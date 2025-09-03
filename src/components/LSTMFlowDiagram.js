import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FlowContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3rem;
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
  position: relative;
  min-height: 80vh;
`;

const FlowTitle = styled(motion.h3)`
  color: white;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2rem;
  text-align: center;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const FlowDiagram = styled(motion.div)`
  position: relative;
  width: 100%;
  height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at center, rgba(102, 126, 234, 0.1) 0%, transparent 70%);
  border-radius: 20px;
  overflow: hidden;
  
  @media (max-width: 768px) {
    height: 500px;
  }
`;

const NodeContainer = styled(motion.div)`
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
  z-index: 2;
  cursor: pointer;
`;

const Node = styled(motion.div)`
  width: ${props => props.$size || '100px'};
  height: ${props => props.$size || '100px'};
  border-radius: 50%;
  background: ${props => props.$gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  border: 4px solid ${props => props.$borderColor || 'rgba(255, 255, 255, 0.4)'};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: ${props => props.$fontSize || '0.9rem'};
  text-align: center;
  line-height: 1.1;
  box-shadow: 
    0 10px 40px rgba(0, 0, 0, 0.3),
    inset 0 2px 10px rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(20px);
  position: relative;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &::before {
    content: '';
    position: absolute;
    top: -4px;
    left: -4px;
    right: -4px;
    bottom: -4px;
    background: ${props => props.$gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
    border-radius: 50%;
    z-index: -1;
    opacity: 0.6;
    filter: blur(15px);
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 15%;
    left: 15%;
    width: 70%;
    height: 70%;
    background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.4) 0%, transparent 60%);
    border-radius: 50%;
    pointer-events: none;
  }
  
  @media (max-width: 768px) {
    width: ${props => props.$size ? `calc(${props.$size} * 0.75)` : '75px'};
    height: ${props => props.$size ? `calc(${props.$size} * 0.75)` : '75px'};
    font-size: ${props => props.$fontSize ? `calc(${props.$fontSize} * 0.8)` : '0.75rem'};
  }
`;

const NodeLabel = styled.div`
  color: rgba(255, 255, 255, 0.95);
  font-size: 0.9rem;
  font-weight: 600;
  text-align: center;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  background: rgba(255, 255, 255, 0.1);
  padding: 0.3rem 0.8rem;
  border-radius: 12px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  
  @media (max-width: 768px) {
    font-size: 0.75rem;
    padding: 0.2rem 0.6rem;
  }
`;

const ConnectionLine = styled(motion.div)`
  position: absolute;
  height: 4px;
  background: linear-gradient(90deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 3px;
  z-index: 1;
  box-shadow: 0 2px 10px rgba(79, 172, 254, 0.4);
  
  &::after {
    content: '';
    position: absolute;
    right: -12px;
    top: -8px;
    width: 0;
    height: 0;
    border-left: 18px solid #00f2fe;
    border-top: 8px solid transparent;
    border-bottom: 8px solid transparent;
    filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.3));
  }
`;

const FeedbackLine = styled(motion.div)`
  position: absolute;
  height: 3px;
  background: linear-gradient(90deg, #ff6b9d 0%, #c44569 100%);
  border-radius: 2px;
  z-index: 1;
  box-shadow: 0 2px 8px rgba(255, 107, 157, 0.4);
  
  &::after {
    content: '';
    position: absolute;
    right: -10px;
    top: -6px;
    width: 0;
    height: 0;
    border-left: 15px solid #c44569;
    border-top: 6px solid transparent;
    border-bottom: 6px solid transparent;
  }
`;

const ProcessInfo = styled(motion.div)`
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(30px);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  color: rgba(255, 255, 255, 0.95);
  font-size: 1rem;
  line-height: 1.6;
  max-width: 600px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  
  @media (max-width: 768px) {
    padding: 1.5rem;
    font-size: 0.9rem;
  }
`;

const ControlPanel = styled(motion.div)`
  display: flex;
  gap: 1.5rem;
  margin-top: 1.5rem;
  flex-wrap: wrap;
  justify-content: center;
  
  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

const ControlButton = styled(motion.button)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
  padding: 1rem 2rem;
  border-radius: 30px;
  font-weight: 600;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
  }
  
  &:hover::before {
    left: 100%;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    padding: 0.8rem 1.5rem;
    font-size: 0.8rem;
  }
`;

// LSTM 节点数据 - 重新设计为更符合图片的布局
const lstmNodes = [
  {
    id: 'noise_input',
    label: '随机噪声',
    content: ['z ~ N(0,1)'],
    position: { top: '15%', left: '10%' },
    gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    borderColor: '#fda085',
    size: '95px'
  },
  {
    id: 'generator',
    label: '生成器',
    content: ['G(z)'],
    position: { top: '15%', left: '40%' },
    gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    borderColor: '#fed6e3',
    size: '110px'
  },
  {
    id: 'lstm_output',
    label: '模型输出',
    content: ['y_pred'],
    position: { top: '15%', left: '75%' },
    gradient: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
    borderColor: '#a6c1ee',
    size: '100px'
  },
  {
    id: 'real_data',
    label: '真实数据',
    content: ['x_real'],
    position: { top: '65%', left: '10%' },
    gradient: 'linear-gradient(135deg, #a8e6cf 0%, #88d8a3 100%)',
    borderColor: '#88d8a3',
    size: '95px'
  },
  {
    id: 'discriminator',
    label: '判别器',
    content: ['D(x)'],
    position: { top: '65%', left: '40%' },
    gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    borderColor: '#fecfef',
    size: '110px'
  },
  {
    id: 'feedback',
    label: '反馈信号',
    content: ['损失', '反馈'],
    position: { top: '65%', left: '75%' },
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderColor: '#764ba2',
    size: '100px'
  }
];

// 连接线配置
const connections = [
  {
    id: 'noise-generator',
    style: { top: '17%', left: '21%', width: '13%' }
  },
  {
    id: 'generator-output',
    style: { top: '17%', left: '54%', width: '15%' }
  },
  {
    id: 'real-discriminator',
    style: { top: '67%', left: '21%', width: '13%' }
  },
  {
    id: 'discriminator-feedback',
    style: { top: '67%', left: '54%', width: '15%' }
  }
];

// 反馈连接线
const feedbackConnections = [
  {
    id: 'output-feedback',
    style: { 
      top: '40%', 
      left: '52%', 
      width: '30%', 
      height: '3px',
      transform: 'rotate(90deg)',
      transformOrigin: 'left center'
    }
  }
];

function LSTMFlowDiagram() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedNode, setSelectedNode] = useState(null);

  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => {
          if (prev >= 4) {
            setIsAnimating(false);
            return 0;
          }
          return prev + 1;
        });
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentStep, isAnimating]);

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating);
    if (!isAnimating) {
      setCurrentStep(0);
    }
  };

  const resetAnimation = () => {
    setCurrentStep(0);
    setIsAnimating(false);
    setSelectedNode(null);
  };

  const handleNodeClick = (nodeId) => {
    setSelectedNode(selectedNode === nodeId ? null : nodeId);
  };

  const getNodeDescription = (nodeId) => {
    const descriptions = {
      noise_input: "随机噪声输入：符合标准正态分布N(0,1)的随机向量，为生成器提供随机性",
      generator: "生成器网络：基于随机噪声z生成人工数据，目标是生成与真实数据难以区分的样本",
      lstm_output: "模型预测输出：经过LSTM处理后的最终预测结果，用于下游任务",
      real_data: "真实数据集：来自实际应用场景的真实样本，作为训练的目标分布",
      discriminator: "判别器网络：区分真实数据和生成数据，为生成器提供训练信号",
      feedback: "反馈训练信号：基于判别结果产生的损失信号，用于指导网络优化"
    };
    return descriptions[nodeId] || "点击节点查看详细信息";
  };

  const getCurrentStepDescription = () => {
    const stepDescriptions = [
      "初始状态：系统准备开始训练流程",
      "数据输入阶段：随机噪声和真实数据分别输入对应网络",
      "网络处理阶段：生成器和判别器并行处理输入数据",
      "输出生成阶段：生成预测结果和判别结果",
      "反馈优化阶段：基于损失函数优化网络参数"
    ];
    return stepDescriptions[currentStep] || stepDescriptions[0];
  };

  return (
    <FlowContainer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <FlowTitle
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        🚀 LSTM 执行流程图
      </FlowTitle>

      <FlowDiagram>
        {/* 渲染所有节点 */}
        {lstmNodes.map((node, index) => (
          <NodeContainer
            key={node.id}
            style={node.position}
            initial={{ scale: 0, opacity: 0, rotate: -180 }}
            animate={{ 
              scale: 1, 
              opacity: currentStep >= Math.floor(index / 2) ? 1 : 0.4,
              rotate: 0,
              filter: currentStep >= Math.floor(index / 2) ? 'brightness(1)' : 'brightness(0.6)'
            }}
            transition={{ 
              delay: index * 0.15,
              duration: 0.8,
              type: "spring",
              stiffness: 120,
              damping: 15
            }}
            whileHover={{ scale: 1.1, z: 10 }}
            onClick={() => handleNodeClick(node.id)}
          >
            <Node
              $gradient={node.gradient}
              $borderColor={node.borderColor}
              $size={node.size}
              $fontSize={node.fontSize}
              whileHover={{ 
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.4)",
                y: -10,
                scale: 1.05
              }}
              animate={{
                boxShadow: selectedNode === node.id 
                  ? "0 0 40px rgba(255, 255, 255, 0.8)" 
                  : "0 10px 40px rgba(0, 0, 0, 0.3)",
                scale: selectedNode === node.id ? 1.05 : 1
              }}
            >
              {node.content.map((text, i) => (
                <div key={i} style={{ fontSize: i > 0 ? '0.8em' : '1em' }}>{text}</div>
              ))}
            </Node>
            <NodeLabel>{node.label}</NodeLabel>
          </NodeContainer>
        ))}

        {/* 渲染主要连接线 */}
        {connections.map((connection, index) => (
          <ConnectionLine
            key={connection.id}
            style={connection.style}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ 
              scaleX: currentStep > index ? 1 : 0, 
              opacity: currentStep > index ? 1 : 0 
            }}
            transition={{ 
              delay: (index + 1) * 0.6,
              duration: 0.8,
              ease: "easeOut"
            }}
          />
        ))}

        {/* 渲染反馈连接线 */}
        {feedbackConnections.map((feedback, index) => (
          <FeedbackLine
            key={feedback.id}
            style={feedback.style}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ 
              scaleY: currentStep >= 4 ? 1 : 0, 
              opacity: currentStep >= 4 ? 1 : 0 
            }}
            transition={{ 
              delay: 3,
              duration: 1,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* 添加装饰性粒子效果 */}
        {Array.from({ length: 12 }, (_, i) => (
          <motion.div
            key={`particle-${i}`}
            style={{
              position: 'absolute',
              width: `${3 + Math.random() * 3}px`,
              height: `${3 + Math.random() * 3}px`,
              background: `rgba(${100 + Math.random() * 155}, ${150 + Math.random() * 105}, 255, 0.6)`,
              borderRadius: '50%',
              left: `${10 + i * 7}%`,
              top: `${20 + (i % 4) * 15}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 1, 0.2],
              scale: [0.5, 1.2, 0.5]
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut"
            }}
          />
        ))}
      </FlowDiagram>

      <ProcessInfo
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        key={selectedNode || currentStep}
      >
        {selectedNode ? (
          <div>
            <strong style={{ color: '#4facfe', fontSize: '1.1em' }}>
              {lstmNodes.find(n => n.id === selectedNode)?.label}
            </strong>
            <br />
            <div style={{ marginTop: '1rem', lineHeight: '1.7' }}>
              {getNodeDescription(selectedNode)}
            </div>
          </div>
        ) : (
          <div>
            <strong style={{ color: '#4facfe', fontSize: '1.1em' }}>
              步骤 {currentStep + 1}: {getCurrentStepDescription()}
            </strong>
            <br />
            <div style={{ marginTop: '1rem', opacity: 0.8, fontSize: '0.9em' }}>
              点击任意节点了解其详细功能，或使用控制按钮查看动态演示
            </div>
          </div>
        )}
      </ProcessInfo>

      <ControlPanel>
        <ControlButton
          onClick={toggleAnimation}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            background: isAnimating 
              ? 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)'
              : 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
          }}
        >
          {isAnimating ? '⏸️ 暂停演示' : '▶️ 开始演示'}
        </ControlButton>

        <ControlButton
          onClick={resetAnimation}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          disabled={isAnimating}
        >
          🔄 重置流程
        </ControlButton>

        <ControlButton
          onClick={() => setCurrentStep(Math.min(currentStep + 1, 4))}
          disabled={isAnimating || currentStep >= 4}
          whileHover={!isAnimating && currentStep < 4 ? { scale: 1.05, y: -2 } : {}}
          whileTap={!isAnimating && currentStep < 4 ? { scale: 0.95 } : {}}
        >
          ⏭️ 下一步
        </ControlButton>

        <ControlButton
          onClick={() => setSelectedNode(null)}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          disabled={!selectedNode}
        >
          📋 查看概览
        </ControlButton>
      </ControlPanel>
    </FlowContainer>
  );
}

export default LSTMFlowDiagram;