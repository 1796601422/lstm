import { useState, useImperativeHandle, forwardRef, useCallback } from 'react';

// 3D LSTM数据引擎
const LSTM3DDataEngine = forwardRef(({ onDataUpdate }, ref) => {
  // 预设数据集
  const [datasets] = useState({
    chinese: {
      name: "中文序列",
      sequence: ['今天', '天气', '很', '好', '适合', '学习'],
      description: "中文句子处理演示"
    },
    english: {
      name: "英文序列", 
      sequence: ['The', 'weather', 'is', 'very', 'nice', 'today'],
      description: "英文句子处理演示"
    },
    numbers: {
      name: "数字序列",
      sequence: ['1', '2', '3', '4', '5', '6'],
      description: "数字序列预测演示"
    },
    emotions: {
      name: "情感序列",
      sequence: ['开心', '快乐', '兴奋', '满足'],
      description: "情感分析演示"
    },
    long_sequence: {
      name: "长序列",
      sequence: ['机器', '学习', '是', '人工', '智能', '的', '重要', '分支', '领域'],
      description: "长序列处理演示"
    }
  });

  // LSTM网络参数
  const [networkParams] = useState({
    hiddenSize: 128,
    numLayers: 2,
    inputSize: 64,
    outputSize: 32,
    learningRate: 0.001,
    batchSize: 32
  });

  // 激活函数
  const sigmoid = (x) => 1 / (1 + Math.exp(-Math.max(-500, Math.min(500, x))));
  const tanh = (x) => Math.tanh(Math.max(-10, Math.min(10, x)));

  // 生成词嵌入向量
  const generateEmbedding = useCallback((word, index) => {
    const embedding = [];
    const wordHash = word.split('').reduce((hash, char) => {
      return char.charCodeAt(0) + ((hash << 5) - hash);
    }, 0);
    
    for (let i = 0; i < networkParams.inputSize; i++) {
      const seed = (wordHash + index * 7 + i * 13) / 1000;
      embedding.push(Math.sin(seed) * 0.5 + Math.cos(seed * 1.3) * 0.3);
    }
    
    // 归一化
    const norm = Math.sqrt(embedding.reduce((sum, val) => sum + val * val, 0));
    return norm > 0 ? embedding.map(val => val / norm) : embedding;
  }, [networkParams.inputSize]);

  // 模拟LSTM门控计算
  const computeGates = useCallback((input, hiddenState, cellState, timeStep) => {
    const combinedInput = [...input, ...hiddenState];
    
    // 遗忘门
    const forgetGate = sigmoid(
      combinedInput.reduce((sum, val, i) => 
        sum + val * Math.sin(i * 0.1 + timeStep * 0.05), 0
      ) * 0.1
    );
    
    // 输入门
    const inputGate = sigmoid(
      combinedInput.reduce((sum, val, i) => 
        sum + val * Math.cos(i * 0.15 + timeStep * 0.07), 0
      ) * 0.1
    );
    
    // 候选值
    const candidateValues = combinedInput.map((val, i) => 
      tanh(val * Math.sin(i * 0.2 + timeStep * 0.03) + timeStep * 0.01)
    );
    
    // 输出门
    const outputGate = sigmoid(
      combinedInput.reduce((sum, val, i) => 
        sum + val * Math.sin(i * 0.12 + timeStep * 0.04), 0
      ) * 0.1
    );
    
    return {
      forget: forgetGate,
      input: inputGate,
      output: outputGate,
      candidates: candidateValues
    };
  }, []);

  // 更新LSTM状态
  const updateLSTMState = useCallback((gates, prevCellState, prevHiddenState) => {
    // 更新细胞状态
    const newCellState = prevCellState.map((cell, i) => 
      gates.forget * cell + gates.input * (gates.candidates[i] || 0)
    );
    
    // 更新隐藏状态
    const newHiddenState = newCellState.map(cell => 
      gates.output * tanh(cell)
    );
    
    return {
      cellState: newCellState,
      hiddenState: newHiddenState
    };
  }, []);

  // 计算注意力权重
  const computeAttention = useCallback((hiddenStates, currentStep) => {
    const weights = hiddenStates.map((hidden, step) => {
      const distance = Math.abs(step - currentStep);
      const similarity = hidden.reduce((sum, val, i) => 
        sum + val * (hiddenStates[currentStep]?.[i] || 0), 0
      );
      return Math.exp(-distance * 0.3 + similarity * 0.5);
    });
    
    const sumWeights = weights.reduce((sum, w) => sum + w, 0);
    return weights.map(w => sumWeights > 0 ? w / sumWeights : 0);
  }, []);

  // 处理完整序列
  const processSequence = useCallback((sequence) => {
    const results = [];
    let cellState = Array(networkParams.hiddenSize).fill(0);
    let hiddenState = Array(networkParams.hiddenSize).fill(0);
    const allHiddenStates = [];
    
    sequence.forEach((word, timeStep) => {
      // 生成输入嵌入
      const embedding = generateEmbedding(word, timeStep);
      
      // 计算门控
      const gates = computeGates(embedding, hiddenState, cellState, timeStep);
      
      // 更新状态
      const newStates = updateLSTMState(gates, cellState, hiddenState);
      cellState = newStates.cellState;
      hiddenState = newStates.hiddenState;
      
      allHiddenStates.push([...hiddenState]);
      
      // 计算注意力
      const attentionWeights = computeAttention(allHiddenStates, timeStep);
      
      // 计算输出概率
      const outputLogits = hiddenState.slice(0, networkParams.outputSize);
      const outputProbs = outputLogits.map(logit => sigmoid(logit));
      
      // 存储结果
      results.push({
        timeStep,
        word,
        embedding,
        gates: {
          forget: gates.forget,
          input: gates.input,
          output: gates.output,
          candidates: gates.candidates
        },
        states: {
          cellState: [...cellState],
          hiddenState: [...hiddenState]
        },
        attention: attentionWeights,
        output: outputProbs,
        // 3D可视化用的标量值
        scalars: {
          cellStateNorm: Math.sqrt(cellState.reduce((sum, val) => sum + val * val, 0)) / cellState.length,
          hiddenStateNorm: Math.sqrt(hiddenState.reduce((sum, val) => sum + val * val, 0)) / hiddenState.length,
          forgetGateValue: gates.forget,
          inputGateValue: gates.input,
          outputGateValue: gates.output,
          attentionSum: attentionWeights.reduce((sum, w) => sum + w, 0)
        }
      });
    });
    
    return results;
  }, [networkParams, generateEmbedding, computeGates, updateLSTMState, computeAttention]);

  // 生成3D可视化数据
  const generate3DVisualizationData = useCallback((sequence, timeStep = 0) => {
    const results = processSequence(sequence);
    const currentResult = results[timeStep] || results[0];
    
    return {
      sequence: sequence,
      currentIndex: timeStep,
      timeStep: timeStep,
      totalSteps: sequence.length,
      
      // 当前步骤的数据
      currentWord: sequence[timeStep],
      currentEmbedding: currentResult.embedding,
      
      // LSTM状态
      states: {
        cellState: currentResult.states.cellState,
        hiddenState: currentResult.states.hiddenState,
        cellStateHistory: results.map(r => r.scalars.cellStateNorm),
        hiddenStateHistory: results.map(r => r.scalars.hiddenStateNorm)
      },
      
      // 门控值
      gates: {
        forget: currentResult.scalars.forgetGateValue,
        input: currentResult.scalars.inputGateValue,
        output: currentResult.scalars.outputGateValue,
        forgetHistory: results.map(r => r.scalars.forgetGateValue),
        inputHistory: results.map(r => r.scalars.inputGateValue),
        outputHistory: results.map(r => r.scalars.outputGateValue)
      },
      
      // 注意力权重
      attention: {
        weights: currentResult.attention,
        focusedSteps: currentResult.attention.map((w, i) => ({step: i, weight: w}))
          .filter(item => item.weight > 0.1)
          .sort((a, b) => b.weight - a.weight)
      },
      
      // 3D空间位置数据
      positions: sequence.map((word, index) => ({
        word: word,
        index: index,
        position: [
          (index - sequence.length / 2) * 3, // X轴：时间步
          0, // Y轴：高度
          0  // Z轴：深度
        ],
        // 记忆投影位置
        memoryProjection: [
          (index - sequence.length / 2) * 3,
          -3, // 投影到底部平面
          -5
        ]
      })),
      
      // 连接强度
      connections: sequence.slice(0, -1).map((word, index) => ({
        from: index,
        to: index + 1,
        strength: results[index + 1]?.attention[index] || 0.5,
        active: index < timeStep
      })),
      
      // 网络参数
      networkParams: networkParams,
      
      // 性能统计
      stats: {
        totalParameters: networkParams.hiddenSize * 4 * (networkParams.inputSize + networkParams.hiddenSize),
        memoryUsage: results.length * networkParams.hiddenSize * 4, // 字节
        computeComplexity: sequence.length * networkParams.hiddenSize * networkParams.hiddenSize
      }
    };
  }, [processSequence, networkParams]);

  // 暴露给父组件的方法
  useImperativeHandle(ref, () => ({
    // 加载数据集
    loadDataset: (datasetName = 'chinese') => {
      const dataset = datasets[datasetName];
      if (!dataset) return null;
      
      const visualizationData = generate3DVisualizationData(dataset.sequence, 0);
      
      if (onDataUpdate) {
        onDataUpdate(visualizationData);
      }
      
      return visualizationData;
    },

    // 更新时间步
    updateTimeStep: (sequence, timeStep) => {
      const visualizationData = generate3DVisualizationData(sequence, timeStep);
      
      if (onDataUpdate) {
        onDataUpdate(visualizationData);
      }
      
      return visualizationData;
    },

    // 获取可用数据集
    getAvailableDatasets: () => {
      return Object.keys(datasets).map(key => ({
        key,
        name: datasets[key].name,
        description: datasets[key].description,
        sequence: datasets[key].sequence,
        length: datasets[key].sequence.length
      }));
    },

    // 创建自定义序列
    createCustomSequence: (words) => {
      if (!Array.isArray(words) || words.length === 0) return null;
      
      const visualizationData = generate3DVisualizationData(words, 0);
      
      if (onDataUpdate) {
        onDataUpdate(visualizationData);
      }
      
      return visualizationData;
    },

    // 更新网络参数
    updateNetworkParams: (newParams) => {
      Object.assign(networkParams, newParams);
    },

    // 获取当前网络参数
    getNetworkParams: () => ({ ...networkParams }),

    // 重置网络
    resetNetwork: () => {
      // 重置可以在这里实现参数重新初始化
      console.log('Network reset');
    },

    // 导出数据
    exportData: (sequence, timeStep) => {
      const data = generate3DVisualizationData(sequence, timeStep);
      return {
        timestamp: new Date().toISOString(),
        data: data,
        metadata: {
          version: '1.0',
          type: '3D_LSTM_Visualization',
          description: 'LSTM 3D visualization data export'
        }
      };
    }
  }), [datasets, generate3DVisualizationData, networkParams, onDataUpdate]);

  // 数据引擎是隐藏组件
  return null;
});

LSTM3DDataEngine.displayName = 'LSTM3DDataEngine';

export default LSTM3DDataEngine;
