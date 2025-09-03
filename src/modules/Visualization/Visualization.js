import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import LSTM3DScene from './components/LSTM3DScene';
import LSTM3DDataEngine from './components/LSTM3DDataEngine';
import lstmFlowImage from '../../image/image.png';

// 主容器 - 深色玻璃态风格
const VisualizationContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0c0c1e 0%, #1a1a2e 50%, #16213e 100%);
  color: #ffffff;
  padding: 1rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 107, 107, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 40% 80%, rgba(78, 205, 196, 0.1) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const Title = styled(motion.h1)`
  font-size: 2.8rem;
  text-align: center;
  margin-bottom: 2rem;
  background: linear-gradient(45deg, #7877c6, #4ecdc4, #ff6b6b);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 900;
  letter-spacing: 3px;
  text-shadow: 0 0 30px rgba(120, 119, 198, 0.5);
`;

// 标签页容器
const TabContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const TabButton = styled(motion.button)`
  padding: 12px 24px;
  border: none;
  border-radius: 50px;
  background: ${props => props.$active 
    ? 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' 
    : 'rgba(255, 255, 255, 0.1)'};
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  
  &:hover {
    background: ${props => props.$active 
      ? 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' 
      : 'rgba(255, 255, 255, 0.2)'};
    transform: translateY(-2px);
  }
`;

// 全屏布局
const MainLayout = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 1800px;
  margin: 0 auto;
  height: 85vh;
`;

// 2维LSTM容器
const LSTM2DContainer = styled.div`
  display: flex;
  gap: 2rem;
  height: 100%;
  padding: 1rem;
  
  @media (max-width: 1024px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

// 图片展示区域
const ImageSection = styled.div`
  flex: 1;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  backdrop-filter: blur(10px);
  position: relative;
`;

const ImageTitle = styled.h3`
  color: #64b5f6;
  font-size: 1.2rem;
  margin-bottom: 1rem;
  text-align: center;
  font-weight: 600;
`;

const LSTMImage = styled.img`
  max-width: 100%;
  max-height: 400px;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  object-fit: contain;
`;

// 流程演示区域
const FlowSection = styled.div`
  flex: 1;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  overflow-y: auto;
`;

const FlowTitle = styled.h3`
  color: #64b5f6;
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
  text-align: center;
  font-weight: 600;
`;

// LSTM步骤容器
const StepContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
`;

const Step = styled(motion.div)`
  background: ${props => props.$active 
    ? 'linear-gradient(135deg, rgba(100, 181, 246, 0.2) 0%, rgba(30, 60, 114, 0.3) 100%)'
    : 'rgba(255, 255, 255, 0.05)'};
  border: 1px solid ${props => props.$active 
    ? 'rgba(100, 181, 246, 0.5)'
    : 'rgba(255, 255, 255, 0.1)'};
  border-radius: 15px;
  padding: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: linear-gradient(135deg, rgba(100, 181, 246, 0.1) 0%, rgba(30, 60, 114, 0.2) 100%);
    transform: translateX(5px);
  }
`;

const StepNumber = styled.div`
  display: inline-block;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: ${props => props.$active 
    ? 'linear-gradient(135deg, #64b5f6 0%, #1e3c72 100%)'
    : 'rgba(255, 255, 255, 0.2)'};
  color: white;
  text-align: center;
  line-height: 30px;
  font-weight: 600;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
`;

const StepTitle = styled.h4`
  color: white;
  font-size: 1rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const StepDescription = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0;
`;

const ControlPanel = styled.div`
  margin-top: 1.5rem;
  text-align: center;
`;

const PlayButton = styled(motion.button)`
  padding: 12px 24px;
  background: linear-gradient(45deg, #64b5f6, #1e3c72);
  border: none;
  border-radius: 25px;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  margin: 0 0.5rem;
  
  &:hover {
    transform: scale(1.05);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

// 3D实时介绍区域
const RealTimeExplanation = styled.div`
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  right: 1rem;
  max-height: 140px;
  background: rgba(0, 0, 0, 0.9);
  border: 1px solid rgba(100, 181, 246, 0.4);
  border-radius: 12px;
  padding: 1rem;
  backdrop-filter: blur(15px);
  z-index: 1000;
  overflow: hidden;
  
  @media (max-width: 768px) {
    max-height: 120px;
    padding: 0.8rem;
    font-size: 0.85rem;
  }
`;

const ExplanationHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
`;

const CurrentStep = styled.div`
  color: #64b5f6;
  font-size: 1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ProcessDescription = styled.div`
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.85rem;
  line-height: 1.4;
  margin-bottom: 0.7rem;
`;

const StatusIndicators = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const StatusItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem 0.6rem;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 15px;
  font-size: 0.75rem;
  white-space: nowrap;
`;

const StatusDot = styled.div`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${props => props.color || '#64b5f6'};
  flex-shrink: 0;
`;

// 2D气泡解读样式
const BubbleExplanation = styled.div`
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  right: 1rem;
  background: rgba(0, 0, 0, 0.85);
  border: 1px solid rgba(100, 181, 246, 0.4);
  border-radius: 15px;
  padding: 1rem;
  backdrop-filter: blur(10px);
  max-height: 120px;
  overflow: hidden;
`;

const BubbleHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
`;

const BubbleTitle = styled.div`
  color: #64b5f6;
  font-size: 0.95rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const BubbleStepIndicator = styled.span`
  background: linear-gradient(45deg, #64b5f6, #1e3c72);
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
  fontSize: 0.75rem;
  color: white;
  font-weight: 600;
`;

const BubbleContent = styled.div`
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.8rem;
  line-height: 1.4;
  margin-bottom: 0.7rem;
`;

const BubbleIndicators = styled.div`
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
`;

const BubbleStatusItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.5rem;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  font-size: 0.7rem;
  white-space: nowrap;
`;



function Visualization() {
  // 标签页状态
  const [activeTab, setActiveTab] = useState('2d');
  
  // 3D可视化状态管理
  const [visualizationData, setVisualizationData] = useState({
    sequence: ['今天', '天气', '很', '好'],
    currentIndex: 0,
    timeStep: 0,
    totalSteps: 4,
    states: {
      cellState: [],
      hiddenState: [],
      cellStateHistory: [],
      hiddenStateHistory: []
    },
    gates: {
      forget: 0.5,
      input: 0.5,
      output: 0.5,
      forgetHistory: [],
      inputHistory: [],
      outputHistory: []
    },
    positions: [],
    connections: [],
    networkParams: {}
  });

  // 2D LSTM 流程状态
  const [lstm2DState, setLstm2DState] = useState({
    currentStep: 0,
    isPlaying: false,
    sequence: ['我', '爱', '深度', '学习']
  });

  // 数据引擎引用
  const dataEngineRef = useRef();

  // LSTM步骤定义
  const lstmSteps = [
    {
      id: 0,
      title: "🚪 遗忘门 (Forget Gate)",
      description: "决定从细胞状态中遗忘哪些信息。通过sigmoid函数输出0-1之间的值，0表示完全遗忘，1表示完全保留。"
    },
    {
      id: 1,
      title: "📥 输入门 (Input Gate)", 
      description: "决定哪些新信息将被存储在细胞状态中。包含一个sigmoid层决定更新哪些值，一个tanh层创建候选值向量。"
    },
    {
      id: 2,
      title: "🔄 更新细胞状态 (Update Cell State)",
      description: "结合遗忘门和输入门的结果，更新细胞状态。丢弃决定遗忘的信息，加入新的候选信息。"
    },
    {
      id: 3,
      title: "📤 输出门 (Output Gate)",
      description: "决定输出什么内容。运行sigmoid层决定细胞状态的哪些部分将输出，并通过tanh处理细胞状态。"
    },
    {
      id: 4,
      title: "🧠 隐藏状态 (Hidden State)",
      description: "基于细胞状态和输出门的决定，生成当前时刻的隐藏状态输出，作为下一时刻的输入。"
    }
  ];

  // 标签页配置
  const tabs = [
    { id: '2d', label: '📊 2D流程图', icon: '📊' },
    { id: '3d', label: '🌌 3D可视化', icon: '🌌' }
  ];

  // 初始化数据引擎
  useEffect(() => {
    if (dataEngineRef.current) {
      dataEngineRef.current.loadDataset('chinese');
    }
  }, []);

  // 处理数据更新
  const handleDataUpdate = (updateInfo) => {
    // 如果传入的是更新信息对象
    if (updateInfo && updateInfo.type) {
      if (updateInfo.type === 'updateTimeStep') {
        // 使用数据引擎更新时间步
        if (dataEngineRef.current) {
          dataEngineRef.current.updateTimeStep(
            updateInfo.payload.sequence, 
            updateInfo.payload.timeStep
          );
        }
      } else if (updateInfo.type === 'loadDataset') {
        // 加载数据集
        if (dataEngineRef.current) {
          dataEngineRef.current.loadDataset(updateInfo.payload);
        }
      }
    } else {
      // 直接设置数据（向后兼容）
      setVisualizationData(updateInfo);
    }
  };

  // 监听visualizationData变化，确保实时介绍同步更新
  useEffect(() => {
    // 每当visualizationData更新时，强制重新渲染
    const forceUpdate = () => {
      // 这个effect会在visualizationData变化时触发重新渲染
    };
    forceUpdate();
  }, [visualizationData.timeStep, visualizationData.sequence]);

  // 2D LSTM 控制函数
  const playLSTMFlow = () => {
    setLstm2DState(prev => ({ ...prev, isPlaying: true, currentStep: 0 }));
    
    // 自动播放流程
    const interval = setInterval(() => {
      setLstm2DState(prev => {
        if (prev.currentStep >= lstmSteps.length - 1) {
          clearInterval(interval);
          return { ...prev, isPlaying: false };
        }
        return { ...prev, currentStep: prev.currentStep + 1 };
      });
    }, 2000);
  };

  const resetLSTMFlow = () => {
    setLstm2DState(prev => ({ ...prev, currentStep: 0, isPlaying: false }));
  };

  const selectStep = (stepId) => {
    if (!lstm2DState.isPlaying) {
      setLstm2DState(prev => ({ ...prev, currentStep: stepId }));
    }
  };

  // 3D实时介绍数据
  const getRealTimeExplanation = () => {
    const currentTimeStep = visualizationData.timeStep;
    const sequence = visualizationData.sequence;
    const currentWord = sequence[currentTimeStep] || sequence[0];
    
    const explanations = [
      {
        step: 0,
        title: "🔄 初始化阶段",
        description: `LSTM网络开始处理序列的第一个词"${sequence[0] || '今天'}"。此时隐藏状态和细胞状态都被初始化为零向量，准备接收新的输入信息。`,
        indicators: [
          { label: "当前输入", value: sequence[0] || '今天', color: "#ffc107" },
          { label: "隐藏状态", value: "初始化", color: "#64b5f6" },
          { label: "细胞状态", value: "清空", color: "#4ecdc4" }
        ]
      },
      {
        step: 1,
        title: "🚪 遗忘门激活",
        description: `处理"${currentWord}"时，遗忘门决定从细胞状态中丢弃哪些不相关的历史信息。3D场景中红色球体的变化反映了遗忘门的激活强度。`,
        indicators: [
          { label: "当前词汇", value: currentWord, color: "#ffc107" },
          { label: "遗忘门", value: "激活中", color: "#ff6b6b" },
          { label: "信息筛选", value: "进行中", color: "#4ecdc4" }
        ]
      },
      {
        step: 2,
        title: "📥 输入门处理",
        description: `输入门和候选向量协同工作，决定将"${currentWord}"的哪些特征存储到细胞状态中。绿色和蓝色球体展示了新信息的整合过程。`,
        indicators: [
          { label: "输入门", value: "计算中", color: "#4ecdc4" },
          { label: "候选值", value: "生成中", color: "#9c27b0" },
          { label: "信息融合", value: "处理中", color: "#64b5f6" }
        ]
      },
      {
        step: 3,
        title: "🔄 状态更新",
        description: `细胞状态被更新，融合了遗忘门筛选后的历史信息和输入门选择的新信息。这一步是LSTM记忆机制的核心，决定了哪些信息会被长期保留。`,
        indicators: [
          { label: "细胞状态", value: "更新中", color: "#64b5f6" },
          { label: "记忆融合", value: "完成", color: "#4ecdc4" },
          { label: "信息保留", value: `关于"${currentWord}"`, color: "#9c27b0" }
        ]
      },
      {
        step: 4,
        title: "📤 输出生成",
        description: `输出门基于更新后的细胞状态决定当前时刻的输出内容。紫色球体的运动轨迹显示了从内部状态到最终输出的转换过程。`,
        indicators: [
          { label: "输出门", value: "激活", color: "#ff9800" },
          { label: "隐藏状态", value: "生成", color: "#4caf50" },
          { label: "预测输出", value: "准备就绪", color: "#9c27b0" }
        ]
      }
    ];

    return explanations[Math.min(currentTimeStep, explanations.length - 1)];
  };

  // 渲染3D实时介绍
  const render3DRealTimeExplanation = () => {
    const explanation = getRealTimeExplanation();
    
    return (
      <RealTimeExplanation>
        <ExplanationHeader>
          <CurrentStep>
            <span>{explanation.title}</span>
          </CurrentStep>
          <span style={{ 
            background: 'linear-gradient(45deg, #64b5f6, #1e3c72)',
            padding: '0.2rem 0.6rem',
            borderRadius: '12px',
            fontSize: '0.8rem',
            color: 'white',
            fontWeight: '600'
          }}>
            {visualizationData.timeStep + 1}/{visualizationData.totalSteps}
          </span>
        </ExplanationHeader>
        
        <ProcessDescription>
          {explanation.description}
        </ProcessDescription>
        
        <StatusIndicators>
          {explanation.indicators.map((indicator, index) => (
            <StatusItem key={index}>
              <StatusDot color={indicator.color} />
              <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                {indicator.label}:
              </span>
              <span style={{ color: 'white', fontWeight: '600' }}>
                {indicator.value}
              </span>
            </StatusItem>
          ))}
        </StatusIndicators>
      </RealTimeExplanation>
    );
  };

  // 2D气泡解读数据
  const get2DBubbleExplanation = () => {
    const currentStep = lstm2DState.currentStep;
    const sequence = lstm2DState.sequence;
    const currentWord = sequence[Math.floor(currentStep / lstmSteps.length * sequence.length)] || sequence[0];
    
    const bubbleExplanations = [
      {
        step: 0,
        title: "🚪 遗忘门计算",
        description: `遗忘门正在分析当前输入"${currentWord}"，决定从细胞状态中保留哪些历史信息。通过sigmoid激活函数输出0-1之间的值来控制信息保留程度。`,
        indicators: [
          { label: "当前输入", value: currentWord, color: "#ffc107" },
          { label: "遗忘门", value: "σ(Wf·[ht-1,xt]+bf)", color: "#ff6b6b" },
          { label: "输出范围", value: "[0,1]", color: "#64b5f6" }
        ]
      },
      {
        step: 1,
        title: "📥 输入门激活",
        description: `输入门与候选向量协同工作，输入门决定更新哪些值，候选向量创建可能添加到状态的新候选值。两者结合控制新信息的存储。`,
        indicators: [
          { label: "输入门", value: "σ(Wi·[ht-1,xt]+bi)", color: "#4ecdc4" },
          { label: "候选值", value: "tanh(Wc·[ht-1,xt]+bc)", color: "#9c27b0" },
          { label: "信息筛选", value: "选择性存储", color: "#64b5f6" }
        ]
      },
      {
        step: 2,
        title: "🔄 细胞状态更新",
        description: `细胞状态更新是LSTM的核心：Ct = ft⊙Ct-1 + it⊙C̃t。遗忘门决定丢弃什么，输入门和候选值决定存储什么新信息。`,
        indicators: [
          { label: "遗忘操作", value: "ft⊙Ct-1", color: "#ff6b6b" },
          { label: "新增操作", value: "it⊙C̃t", color: "#4ecdc4" },
          { label: "长期记忆", value: "已更新", color: "#64b5f6" }
        ]
      },
      {
        step: 3,
        title: "📤 输出门控制",
        description: `输出门基于输入和隐藏状态决定从细胞状态中输出什么信息。它控制哪些内部状态信息会影响当前时刻的输出和下一时刻的计算。`,
        indicators: [
          { label: "输出门", value: "σ(Wo·[ht-1,xt]+bo)", color: "#ff9800" },
          { label: "细胞状态", value: "tanh(Ct)", color: "#64b5f6" },
          { label: "信息过滤", value: "选择输出", color: "#4ecdc4" }
        ]
      },
      {
        step: 4,
        title: "🧠 隐藏状态生成",
        description: `最终的隐藏状态生成：ht = ot⊙tanh(Ct)。输出门控制细胞状态的哪些部分会成为隐藏状态，传递给下一个时间步和网络输出。`,
        indicators: [
          { label: "隐藏状态", value: "ht = ot⊙tanh(Ct)", color: "#4caf50" },
          { label: "传递信息", value: "→ 下一时刻", color: "#64b5f6" },
          { label: "网络输出", value: "当前预测", color: "#9c27b0" }
        ]
      }
    ];

    return bubbleExplanations[Math.min(currentStep, bubbleExplanations.length - 1)];
  };

  // 渲染2D气泡解读
  const render2DBubbleExplanation = () => {
    const bubbleInfo = get2DBubbleExplanation();
    
    return (
      <BubbleExplanation>
        <BubbleHeader>
          <BubbleTitle>
            <span>{bubbleInfo.title}</span>
          </BubbleTitle>
          <BubbleStepIndicator>
            步骤 {lstm2DState.currentStep + 1}/{lstmSteps.length}
          </BubbleStepIndicator>
        </BubbleHeader>
        
        <BubbleContent>
          {bubbleInfo.description}
        </BubbleContent>
        
        <BubbleIndicators>
          {bubbleInfo.indicators.map((indicator, index) => (
            <BubbleStatusItem key={index}>
              <StatusDot color={indicator.color} />
              <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                {indicator.label}:
              </span>
              <span style={{ color: 'white', fontWeight: '600' }}>
                {indicator.value}
              </span>
            </BubbleStatusItem>
          ))}
        </BubbleIndicators>
      </BubbleExplanation>
    );
  };

  // 渲染LSTM流程图
  const renderLSTMFlowDiagram = () => (
    <div style={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center',
      background: 'rgba(255, 255, 255, 0.02)',
      borderRadius: '20px',
      padding: '2rem',
      position: 'relative'
    }}>
      {/* 时间步标识 */}
      <div style={{
        position: 'absolute',
        top: '1rem',
        left: '50%',
        transform: 'translateX(-50%)',
        color: '#64b5f6',
        fontSize: '1.1rem',
        fontWeight: '600'
      }}>
        时间步 t = {lstm2DState.currentStep}
      </div>

      {/* 当前处理字符 */}
      <div style={{
        position: 'absolute',
        top: '3rem',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'linear-gradient(45deg, #64b5f6, #1e3c72)',
        color: 'white',
        padding: '0.5rem 1rem',
        borderRadius: '15px',
        fontSize: '1.2rem',
        fontWeight: '600'
      }}>
        输入: "{lstm2DState.sequence[lstm2DState.currentStep % lstm2DState.sequence.length]}"
      </div>

      {/* LSTM流程图 */}
      <svg width="700" height="450" viewBox="0 0 700 450" style={{ maxWidth: '100%', height: 'auto' }}>
        {/* 背景网格 */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
          </pattern>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          {/* 箭头标记定义 */}
          <marker id="arrowhead" markerWidth="12" markerHeight="8" refX="12" refY="4" orient="auto">
            <polygon points="0 0, 12 4, 0 8" fill="rgba(255, 255, 255, 0.9)" />
          </marker>
        </defs>
        
        <rect width="100%" height="100%" fill="url(#grid)" opacity="0.3"/>

        {/* 上一时刻状态区域 */}
        <g>
          <rect x="30" y="40" width="120" height="120" rx="15" fill="rgba(100, 181, 246, 0.1)" stroke="rgba(100, 181, 246, 0.3)" strokeWidth="1" strokeDasharray="5,5"/>
          <text x="90" y="30" fill="rgba(100, 181, 246, 0.8)" fontSize="11" textAnchor="middle" fontWeight="600">上一时刻状态</text>
        </g>

        {/* 上一时刻隐藏状态 h(t-1) */}
        <g>
          <rect x="40" y="60" width="100" height="35" rx="8" 
                fill={lstm2DState.currentStep >= 0 ? "rgba(100, 181, 246, 0.4)" : "rgba(255, 255, 255, 0.1)"} 
                stroke={lstm2DState.currentStep >= 0 ? "rgba(100, 181, 246, 0.8)" : "rgba(255, 255, 255, 0.3)"} 
                strokeWidth="2"
                filter={lstm2DState.currentStep >= 0 ? "url(#glow)" : "none"}/>
          <text x="90" y="82" fill="white" fontSize="13" textAnchor="middle" fontWeight="600">h(t-1)</text>
        </g>

        {/* 上一时刻细胞状态 C(t-1) */}
        <g>
          <rect x="40" y="110" width="100" height="35" rx="8" 
                fill={lstm2DState.currentStep >= 0 ? "rgba(100, 181, 246, 0.4)" : "rgba(255, 255, 255, 0.1)"} 
                stroke={lstm2DState.currentStep >= 0 ? "rgba(100, 181, 246, 0.8)" : "rgba(255, 255, 255, 0.3)"} 
                strokeWidth="2"
                filter={lstm2DState.currentStep >= 0 ? "url(#glow)" : "none"}/>
          <text x="90" y="132" fill="white" fontSize="13" textAnchor="middle" fontWeight="600">C(t-1)</text>
        </g>

        {/* 当前输入 X(t) */}
        <g>
          <rect x="40" y="380" width="100" height="35" rx="8" 
                fill={lstm2DState.currentStep >= 0 ? "rgba(255, 193, 7, 0.5)" : "rgba(255, 255, 255, 0.1)"} 
                stroke={lstm2DState.currentStep >= 0 ? "rgba(255, 193, 7, 0.9)" : "rgba(255, 255, 255, 0.3)"} 
                strokeWidth="2"
                filter={lstm2DState.currentStep >= 0 ? "url(#glow)" : "none"}/>
          <text x="90" y="402" fill="white" fontSize="13" textAnchor="middle" fontWeight="600">X(t)</text>
        </g>

        {/* LSTM门控区域 */}
        <g>
          <rect x="200" y="150" width="300" height="150" rx="20" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" strokeDasharray="3,3"/>
          <text x="350" y="140" fill="rgba(255, 255, 255, 0.8)" fontSize="12" textAnchor="middle" fontWeight="600">LSTM 门控机制</text>
        </g>

        {/* 遗忘门 */}
        <g>
          <circle cx="240" cy="200" r="30" 
                  fill={lstm2DState.currentStep >= 0 ? "rgba(255, 107, 107, 0.5)" : "rgba(255, 255, 255, 0.1)"} 
                  stroke={lstm2DState.currentStep >= 0 ? "rgba(255, 107, 107, 0.9)" : "rgba(255, 255, 255, 0.3)"} 
                  strokeWidth="3"
                  filter={lstm2DState.currentStep >= 0 ? "url(#glow)" : "none"}/>
          <text x="240" y="205" fill="white" fontSize="11" textAnchor="middle" fontWeight="600">遗忘门</text>
          <text x="240" y="245" fill="rgba(255, 107, 107, 0.9)" fontSize="10" textAnchor="middle" fontWeight="600">f(t)</text>
        </g>

        {/* 输入门 */}
        <g>
          <circle cx="320" cy="250" r="30" 
                  fill={lstm2DState.currentStep >= 1 ? "rgba(78, 205, 196, 0.5)" : "rgba(255, 255, 255, 0.1)"} 
                  stroke={lstm2DState.currentStep >= 1 ? "rgba(78, 205, 196, 0.9)" : "rgba(255, 255, 255, 0.3)"} 
                  strokeWidth="3"
                  filter={lstm2DState.currentStep >= 1 ? "url(#glow)" : "none"}/>
          <text x="320" y="255" fill="white" fontSize="11" textAnchor="middle" fontWeight="600">输入门</text>
          <text x="320" y="295" fill="rgba(78, 205, 196, 0.9)" fontSize="10" textAnchor="middle" fontWeight="600">i(t)</text>
        </g>

        {/* 候选值 */}
        <g>
          <rect x="390" y="230" width="60" height="40" rx="12" 
                fill={lstm2DState.currentStep >= 1 ? "rgba(156, 39, 176, 0.5)" : "rgba(255, 255, 255, 0.1)"} 
                stroke={lstm2DState.currentStep >= 1 ? "rgba(156, 39, 176, 0.9)" : "rgba(255, 255, 255, 0.3)"} 
                strokeWidth="3"
                filter={lstm2DState.currentStep >= 1 ? "url(#glow)" : "none"}/>
          <text x="420" y="255" fill="white" fontSize="11" textAnchor="middle" fontWeight="600">C̃(t)</text>
          <text x="420" y="285" fill="rgba(156, 39, 176, 0.9)" fontSize="9" textAnchor="middle">候选值</text>
        </g>

        {/* 新细胞状态 */}
        <g>
          <rect x="520" y="110" width="100" height="35" rx="8" 
                fill={lstm2DState.currentStep >= 2 ? "rgba(100, 181, 246, 0.5)" : "rgba(255, 255, 255, 0.1)"} 
                stroke={lstm2DState.currentStep >= 2 ? "rgba(100, 181, 246, 0.9)" : "rgba(255, 255, 255, 0.3)"} 
                strokeWidth="3"
                filter={lstm2DState.currentStep >= 2 ? "url(#glow)" : "none"}/>
          <text x="570" y="132" fill="white" fontSize="13" textAnchor="middle" fontWeight="600">C(t)</text>
        </g>

        {/* 输出门 */}
        <g>
          <circle cx="420" cy="80" r="30" 
                  fill={lstm2DState.currentStep >= 3 ? "rgba(255, 152, 0, 0.5)" : "rgba(255, 255, 255, 0.1)"} 
                  stroke={lstm2DState.currentStep >= 3 ? "rgba(255, 152, 0, 0.9)" : "rgba(255, 255, 255, 0.3)"} 
                  strokeWidth="3"
                  filter={lstm2DState.currentStep >= 3 ? "url(#glow)" : "none"}/>
          <text x="420" y="85" fill="white" fontSize="11" textAnchor="middle" fontWeight="600">输出门</text>
          <text x="420" y="125" fill="rgba(255, 152, 0, 0.9)" fontSize="10" textAnchor="middle" fontWeight="600">o(t)</text>
        </g>

        {/* 隐藏状态输出 */}
        <g>
          <rect x="520" y="60" width="100" height="35" rx="8" 
                fill={lstm2DState.currentStep >= 4 ? "rgba(76, 175, 80, 0.5)" : "rgba(255, 255, 255, 0.1)"} 
                stroke={lstm2DState.currentStep >= 4 ? "rgba(76, 175, 80, 0.9)" : "rgba(255, 255, 255, 0.3)"} 
                strokeWidth="3"
                filter={lstm2DState.currentStep >= 4 ? "url(#glow)" : "none"}/>
          <text x="570" y="82" fill="white" fontSize="13" textAnchor="middle" fontWeight="600">h(t)</text>
        </g>

        {/* 连接线和数据流 */}
        {/* h(t-1) 到遗忘门 */}
        {lstm2DState.currentStep >= 0 && (
          <path d="M 140 77 Q 180 120 210 185" stroke="rgba(100, 181, 246, 0.8)" strokeWidth="3" 
                fill="none" markerEnd="url(#arrowhead)"/>
        )}

        {/* C(t-1) 到遗忘门 */}
        {lstm2DState.currentStep >= 0 && (
          <path d="M 140 127 Q 170 150 210 190" stroke="rgba(100, 181, 246, 0.8)" strokeWidth="3" 
                fill="none" markerEnd="url(#arrowhead)"/>
        )}

        {/* X(t) 到输入门 */}
        {lstm2DState.currentStep >= 1 && (
          <path d="M 140 397 Q 200 350 290 270" stroke="rgba(255, 193, 7, 0.8)" strokeWidth="3" 
                fill="none" markerEnd="url(#arrowhead)"/>
        )}

        {/* X(t) 到遗忘门 */}
        {lstm2DState.currentStep >= 0 && (
          <path d="M 90 380 Q 120 300 210 220" stroke="rgba(255, 193, 7, 0.6)" strokeWidth="2" 
                fill="none" markerEnd="url(#arrowhead)" strokeDasharray="5,5"/>
        )}

        {/* 遗忘门到新细胞状态 */}
        {lstm2DState.currentStep >= 2 && (
          <path d="M 270 190 Q 400 150 520 127" stroke="rgba(255, 107, 107, 0.8)" strokeWidth="3" 
                fill="none" markerEnd="url(#arrowhead)"/>
        )}

        {/* 输入门到新细胞状态 */}
        {lstm2DState.currentStep >= 2 && (
          <path d="M 350 235 Q 450 180 520 135" stroke="rgba(78, 205, 196, 0.8)" strokeWidth="3" 
                fill="none" markerEnd="url(#arrowhead)"/>
        )}

        {/* 候选值到新细胞状态 */}
        {lstm2DState.currentStep >= 2 && (
          <path d="M 450 230 Q 480 180 520 140" stroke="rgba(156, 39, 176, 0.8)" strokeWidth="3" 
                fill="none" markerEnd="url(#arrowhead)"/>
        )}

        {/* 新细胞状态到输出门 */}
        {lstm2DState.currentStep >= 3 && (
          <path d="M 520 110 Q 480 90 450 85" stroke="rgba(100, 181, 246, 0.8)" strokeWidth="3" 
                fill="none" markerEnd="url(#arrowhead)"/>
        )}

        {/* 输出门到隐藏状态 */}
        {lstm2DState.currentStep >= 4 && (
          <path d="M 450 77 L 520 77" stroke="rgba(255, 152, 0, 0.8)" strokeWidth="3" 
                fill="none" markerEnd="url(#arrowhead)"/>
        )}

        {/* 数学运算符号 */}
        {lstm2DState.currentStep >= 2 && (
          <>
            <circle cx="480" cy="160" r="15" fill="rgba(255, 255, 255, 0.2)" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="2"/>
            <text x="480" y="167" fill="white" fontSize="16" textAnchor="middle" fontWeight="bold">×</text>
          </>
        )}
        
        {lstm2DState.currentStep >= 2 && (
          <>
            <circle cx="440" cy="180" r="15" fill="rgba(255, 255, 255, 0.2)" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="2"/>
            <text x="440" y="187" fill="white" fontSize="16" textAnchor="middle" fontWeight="bold">+</text>
          </>
        )}

        {lstm2DState.currentStep >= 4 && (
          <>
            <circle cx="480" cy="90" r="15" fill="rgba(255, 255, 255, 0.2)" stroke="rgba(255, 255, 255, 0.5)" strokeWidth="2"/>
            <text x="480" y="97" fill="white" fontSize="16" textAnchor="middle" fontWeight="bold">×</text>
          </>
        )}
      </svg>

      {/* 控制面板 */}
      <div style={{
        position: 'absolute',
        bottom: '1rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '1rem'
      }}>
        <PlayButton
          onClick={playLSTMFlow}
          disabled={lstm2DState.isPlaying}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {lstm2DState.isPlaying ? '⏸️ 播放中...' : '▶️ 播放流程'}
        </PlayButton>
        <PlayButton
          onClick={resetLSTMFlow}
          disabled={lstm2DState.isPlaying}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🔄 重置
        </PlayButton>
      </div>
    </div>
  );

  // 渲染2D LSTM组件
  const render2DLSTM = () => (
    <LSTM2DContainer>
      {/* 左侧：图片展示 */}
      <ImageSection>
        <ImageTitle>📊 LSTM 理论结构图</ImageTitle>
        <LSTMImage src={lstmFlowImage} alt="LSTM 流程图" />
        <div style={{ 
          marginTop: '1rem', 
          color: 'rgba(255, 255, 255, 0.7)', 
          fontSize: '0.9rem',
          textAlign: 'center',
          lineHeight: '1.5'
        }}>
          LSTM的理论结构图，展示门控机制和状态传递关系
        </div>
        {/* 气泡形式的实时解读 */}
        {render2DBubbleExplanation()}
      </ImageSection>

      {/* 右侧：实际流程演示 */}
      <FlowSection>
        <FlowTitle>🎬 实际执行流程演示</FlowTitle>
        {renderLSTMFlowDiagram()}
      </FlowSection>
    </LSTM2DContainer>
  );

  return (
    <VisualizationContainer>
      {/* 3D数据引擎（隐藏组件） */}
      <LSTM3DDataEngine ref={dataEngineRef} onDataUpdate={handleDataUpdate} />
      
      <Title
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        🔬 LSTM 结构可视化实验室
      </Title>

      {/* 标签页导航 */}
      <TabContainer>
        {tabs.map(tab => (
          <TabButton
            key={tab.id}
            $active={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tab.icon} {tab.label}
          </TabButton>
        ))}
      </TabContainer>

      <MainLayout>
                 {/* 根据活跃标签页渲染内容 */}
        <motion.div
           key={activeTab}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
           style={{ flex: 1, position: 'relative' }}
        >
           {activeTab === '3d' ? (
             <>
          <LSTM3DScene
            data={visualizationData}
            onDataUpdate={handleDataUpdate}
          />
               {render3DRealTimeExplanation()}
             </>
           ) : (
             render2DLSTM()
           )}
        </motion.div>
      </MainLayout>
    </VisualizationContainer>
  );
}

export default Visualization;

