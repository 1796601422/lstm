import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const MainContainer = styled.div`
  min-height: 80vh;
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  border-radius: 20px;
  padding: 2rem;
  font-family: 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, sans-serif;
  color: white;
`;

const Title = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 2.5rem;
    margin: 0 0 1rem 0;
    background: linear-gradient(45deg, #3498db, #2ecc71);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .subtitle {
    font-size: 1.5rem;
    color: #e74c3c;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }
  
  .instruction {
    font-size: 1rem;
    color: rgba(255, 255, 255, 0.8);
  }
`;

const TaskSelector = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const TaskCard = styled(motion.div)`
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
  border: 2px solid rgba(255, 255, 255, 0.15);
  border-radius: 16px;
  padding: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  
  &:hover {
    border-color: rgba(255, 255, 255, 0.3);
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
  }
  
  .icon {
    font-size: 3rem;
    margin-bottom: 1rem;
    display: block;
    text-align: center;
  }
  
  .name {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    text-align: center;
    color: white;
  }
  
  .description {
    font-size: 1rem;
    color: rgba(255, 255, 255, 0.8);
    text-align: center;
    margin-bottom: 1rem;
    line-height: 1.5;
  }
  
  .example {
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.6);
    text-align: center;
    font-style: italic;
    background: rgba(0, 0, 0, 0.2);
    padding: 0.5rem;
    border-radius: 8px;
  }
`;

const PredictionInterface = styled.div`
  max-width: 800px;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 20px;
  padding: 2rem;
  backdrop-filter: blur(15px);
`;

const SequenceDisplay = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  text-align: center;
  
  .label {
    font-size: 1rem;
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: 1rem;
  }
  
  .sequence {
    font-size: 1.5rem;
    font-weight: 600;
    color: white;
    font-family: 'Courier New', monospace;
    letter-spacing: 2px;
  }
`;

const InputArea = styled.div`
  margin-bottom: 2rem;
  
  .label {
    font-size: 1rem;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 0.5rem;
    display: block;
  }
  
  input {
    width: 100%;
    padding: 1rem;
    border: 2px solid rgba(255, 255, 255, 0.2);
    border-radius: 8px;
    background: rgba(0, 0, 0, 0.3);
  color: white;
    font-size: 1rem;
    transition: border-color 0.3s ease;
    
    &:focus {
      outline: none;
      border-color: #3498db;
    }
    
    &::placeholder {
      color: rgba(255, 255, 255, 0.5);
    }
  }
`;

const ProcessingIndicator = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  
  .spinner {
    width: 50px;
    height: 50px;
    border: 4px solid rgba(255, 255, 255, 0.3);
    border-top: 4px solid #3498db;
    border-radius: 50%;
    margin-bottom: 1rem;
  }
  
  .text {
    color: rgba(255, 255, 255, 0.8);
    font-size: 1rem;
  }
`;

const PredictionResult = styled(motion.div)`
  background: linear-gradient(135deg, rgba(46, 204, 113, 0.2) 0%, rgba(39, 174, 96, 0.1) 100%);
  border: 2px solid rgba(46, 204, 113, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-top: 2rem;
  text-align: center;
  
  .prediction {
    font-size: 2rem;
    font-weight: bold;
    color: #2ecc71;
    margin-bottom: 1rem;
  }
  
  .explanation {
    font-size: 1rem;
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.5;
  }
`;

const ActionButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
`;

const ActionButton = styled(motion.button)`
  padding: 1rem 2rem;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  color: white;
  background: ${props => 
    props.$variant === 'success' 
      ? 'linear-gradient(135deg, #2ecc71, #27ae60)'
      : props.$variant === 'primary'
      ? 'linear-gradient(135deg, #3498db, #2980b9)'
      : 'linear-gradient(135deg, #e74c3c, #c0392b)'
  };
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const HistoryPanel = styled(motion.div)`
  position: fixed;
  top: 0;
  right: ${props => props.$isOpen ? '0' : '-400px'};
  width: 400px;
  height: 100vh;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(20px);
  border-left: 1px solid rgba(255, 255, 255, 0.15);
  padding: 2rem;
  overflow-y: auto;
  transition: right 0.3s ease;
  z-index: 1000;
  
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    
    h3 {
      color: white;
      margin: 0;
      font-size: 1.5rem;
    }
    
    .close-btn {
      background: rgba(231, 76, 60, 0.8);
      border: none;
      border-radius: 50%;
      width: 30px;
      height: 30px;
      color: white;
      cursor: pointer;
      font-size: 1.2rem;
    }
  }
`;

const HistoryItem = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  
  .task-name {
    color: #3498db;
    font-weight: 600;
    font-size: 0.9rem;
    margin-bottom: 0.5rem;
  }
  
  .sequence {
    color: white;
    font-family: 'Courier New', monospace;
    font-size: 0.8rem;
    margin-bottom: 0.5rem;
  }
  
  .prediction {
    color: #2ecc71;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  
  .explanation {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.75rem;
    line-height: 1.4;
    margin-bottom: 0.5rem;
  }
  
  .timestamp {
    color: rgba(255, 255, 255, 0.5);
    font-size: 0.7rem;
  }
`;

const HistoryToggle = styled(motion.button)`
  position: fixed;
  top: 2rem;
  right: 2rem;
  background: linear-gradient(135deg, #9b59b6, #8e44ad);
  border: none;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
  z-index: 999;
  
  &:hover {
    transform: scale(1.1);
  }
`;

const PredictionPlayground = () => {
  const [currentTask, setCurrentTask] = useState(null);
  const [inputSequence, setInputSequence] = useState('');
  const [prediction, setPrediction] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [predictionHistory, setPredictionHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // 预测任务定义
  const predictionTasks = [
  {
    id: 'weather',
      name: '天气预测',
      icon: '🌤️',
    description: '根据前几天的天气预测今天',
    example: '晴天 → 多云 → 小雨 → ?',
      options: ['晴天', '多云', '小雨', '阴天', '大雨'],
      color: '#3498db'
  },
  {
    id: 'numbers',
      name: '数字序列',
      icon: '🔢',
    description: '预测数字序列的下一个数',
    example: '1, 2, 3, 4, ?',
      options: ['5', '6', '8', '10', '16'],
      color: '#e74c3c'
  },
  {
    id: 'words',
      name: '词语联想',
      icon: '💭',
    description: '根据上下文预测下一个词',
    example: '我喜欢吃苹果和?',
      options: ['香蕉', '橙子', '葡萄', '西瓜', '草莓'],
      color: '#9b59b6'
  },
  {
      id: 'patterns',
      name: '模式识别',
      icon: '🔄',
    description: '识别重复模式',
      example: 'A B A B A ?',
      options: ['A', 'B', 'C', 'AB', 'BA'],
      color: '#2ecc71'
    }
  ];

  // 预定义的序列数据
  const sequenceData = {
    weather: [
      { sequence: '晴天,多云,小雨', answer: '阴天', explanation: '天气模式通常呈现循环变化' },
      { sequence: '小雨,小雨,多云', answer: '晴天', explanation: '雨后通常转晴' },
      { sequence: '晴天,晴天,多云,多云', answer: '小雨', explanation: '天气逐渐转差的趋势' }
    ],
    numbers: [
      { sequence: '1,2,3,4', answer: '5', explanation: '等差数列，公差为1' },
      { sequence: '2,4,6,8', answer: '10', explanation: '等差数列，公差为2' },
      { sequence: '1,1,2,3,5', answer: '8', explanation: '斐波那契数列' },
      { sequence: '1,4,9,16', answer: '25', explanation: '平方数序列' }
    ],
    words: [
      { sequence: '我,喜欢,吃,苹果,和', answer: '香蕉', explanation: '水果类词语联想' },
      { sequence: '今天,天气,很,好,适合', answer: '出门', explanation: '根据语境推测' },
      { sequence: '春天,来了,花儿,开始', answer: '绽放', explanation: '季节性词语联想' }
    ],
    patterns: [
      { sequence: 'A,B,A,B,A', answer: 'B', explanation: 'AB交替模式' },
      { sequence: '红,蓝,红,蓝,红', answer: '蓝', explanation: '颜色交替模式' },
      { sequence: '1,2,2,3,3,3', answer: '4', explanation: '递增重复模式' }
    ]
  };

  // 获取随机序列数据
  const getRandomSequence = (taskId) => {
    const data = sequenceData[taskId];
    return data[Math.floor(Math.random() * data.length)];
  };

  // 处理任务选择
  const handleTaskSelect = (task) => {
    setCurrentTask(task);
    const randomData = getRandomSequence(task.id);
    setInputSequence(randomData.sequence);
    setPrediction('');
    setShowResult(false);
  };

  // 模拟LSTM预测过程
  const simulatePrediction = async () => {
    setIsProcessing(true);
    setShowResult(false);
    
    // 模拟处理时间
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const currentData = sequenceData[currentTask.id].find(
      item => item.sequence === inputSequence
    );
    
    if (currentData) {
      setPrediction(currentData.answer);
      setPredictionHistory(prev => [...prev, {
        task: currentTask.name,
        sequence: inputSequence,
        prediction: currentData.answer,
        explanation: currentData.explanation,
        timestamp: new Date().toLocaleTimeString()
      }]);
    }
    
    setIsProcessing(false);
    setShowResult(true);
  };

  // 重置当前任务
  const resetTask = () => {
    if (currentTask) {
      const randomData = getRandomSequence(currentTask.id);
      setInputSequence(randomData.sequence);
      setPrediction('');
      setShowResult(false);
    }
  };

  // 返回任务选择
  const backToTaskSelection = () => {
    setCurrentTask(null);
    setInputSequence('');
    setPrediction('');
    setShowResult(false);
  };

  // 清除历史记录
  const clearHistory = () => {
    setPredictionHistory([]);
  };

  // 切换历史面板
  const toggleHistory = () => {
    setShowHistory(!showHistory);
  };

  return (
    <MainContainer>
      <Title>
        <h1>🧠 LSTM序列预测平台</h1>
        <div className="subtitle">
          🎯 预测任务
        </div>
        <div className="instruction">
          选择任务并输入序列数据开始预测...
        </div>
      </Title>

      {/* 历史记录切换按钮 */}
      <HistoryToggle
        onClick={toggleHistory}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        📊
      </HistoryToggle>

      {/* 历史记录面板 */}
      <HistoryPanel $isOpen={showHistory}>
        <div className="header">
          <h3>预测历史</h3>
          <button className="close-btn" onClick={toggleHistory}>×</button>
        </div>
        
        {predictionHistory.length === 0 ? (
          <div style={{ color: 'rgba(255, 255, 255, 0.5)', textAlign: 'center', marginTop: '2rem' }}>
            暂无预测记录
          </div>
        ) : (
          <>
            <ActionButton
              onClick={clearHistory}
              style={{ width: '100%', marginBottom: '1rem', fontSize: '0.9rem', padding: '0.5rem' }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              清除历史
            </ActionButton>
            {predictionHistory.slice().reverse().map((item, index) => (
              <HistoryItem
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="task-name">{item.task}</div>
                <div className="sequence">{item.sequence.split(',').join(' → ')} → ?</div>
                <div className="prediction">预测: {item.prediction}</div>
                <div className="explanation">{item.explanation}</div>
                <div className="timestamp">{item.timestamp}</div>
              </HistoryItem>
            ))}
          </>
        )}
      </HistoryPanel>

      {!currentTask ? (
        // 任务选择界面
        <TaskSelector>
          {predictionTasks.map((task) => (
          <TaskCard
            key={task.id}
            onClick={() => handleTaskSelect(task)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: predictionTasks.indexOf(task) * 0.1 }}
            >
              <span className="icon">{task.icon}</span>
              <div className="name">{task.name}</div>
              <div className="description">{task.description}</div>
              <div className="example">{task.example}</div>
          </TaskCard>
        ))}
        </TaskSelector>
      ) : (
        // 预测界面
        <PredictionInterface>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2 style={{ margin: 0, color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {currentTask.icon} {currentTask.name}
            </h2>
            <ActionButton
              onClick={backToTaskSelection}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              返回选择
            </ActionButton>
          </div>

          <SequenceDisplay>
            <div className="label">当前任务: {currentTask.description}</div>
            <div className="sequence">
              {inputSequence.split(',').join(' → ')} → ?
        </div>
          </SequenceDisplay>
        
          <InputArea>
            <label className="label">输入序列数据...</label>
            <input
          type="text"
              value={inputSequence}
              onChange={(e) => setInputSequence(e.target.value)}
              placeholder="请输入序列数据，用逗号分隔..."
            />
          </InputArea>

          {isProcessing && (
            <ProcessingIndicator
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                className="spinner"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <div className="text">🧠 LSTM正在分析序列模式...</div>
            </ProcessingIndicator>
          )}

          {showResult && (
            <PredictionResult
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="prediction">预测结果: {prediction}</div>
              <div className="explanation">
                {sequenceData[currentTask.id].find(item => item.sequence === inputSequence)?.explanation}
              </div>
            </PredictionResult>
          )}

          <ActionButtons>
            <ActionButton
              $variant="primary"
              onClick={simulatePrediction}
              disabled={isProcessing || !inputSequence.trim()}
              whileHover={{ scale: (!isProcessing && inputSequence.trim()) ? 1.05 : 1 }}
              whileTap={{ scale: (!isProcessing && inputSequence.trim()) ? 0.95 : 1 }}
            >
              {isProcessing ? '预测中...' : '🧠 开始预测'}
            </ActionButton>
            <ActionButton
              onClick={resetTask}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔄 换个序列
            </ActionButton>
          </ActionButtons>
        </PredictionInterface>
      )}
    </MainContainer>
  );
};

export default PredictionPlayground;