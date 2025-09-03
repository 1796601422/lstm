import React, { useState, useRef } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const MainContainer = styled.div`
  min-height: 80vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  padding: 2rem;
  font-family: 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, sans-serif;
  color: white;
`;

const Title = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  
  h1 {
    font-size: 2rem;
    margin: 0 0 0.5rem 0;
    color: white;
  }
  
  .subtitle {
    font-size: 1.2rem;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 0.5rem;
  }
  
  .instruction {
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.7);
  }
`;

const GameContainer = styled.div`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const ComponentLibrary = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const LibraryTitle = styled.h3`
  margin: 0 0 1rem 0;
  font-size: 1.1rem;
  color: white;
  text-align: center;
`;

const ComponentItem = styled(motion.div)`
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.1) 100%);
  border-radius: 10px;
  padding: 1rem;
  margin-bottom: 0.8rem;
  cursor: grab;
  border: 2px solid rgba(255, 255, 255, 0.2);
  text-align: center;
  color: white;
  transition: all 0.3s ease;
  user-select: none;
  
  &:hover {
    border-color: rgba(255, 255, 255, 0.4);
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.15) 100%);
    transform: translateY(-2px);
  }
  
  &:active {
    cursor: grabbing;
    transform: scale(0.95);
  }
  
  .icon {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    display: block;
  }
  
  .name {
    font-weight: 600;
    font-size: 0.9rem;
    margin-bottom: 0.3rem;
  }
  
  .description {
    font-size: 0.75rem;
    color: rgba(255, 255, 255, 0.8);
    line-height: 1.3;
  }
`;

const BuildArea = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

const NetworkTitle = styled.h3`
  margin: 0 0 1.5rem 0;
  font-size: 1.1rem;
  color: white;
  text-align: center;
`;

const LayerSlot = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 80px;
  width: 100%;
  padding: 1rem;
  margin-bottom: 1rem;
  background: ${props => 
    props.$filled 
      ? 'linear-gradient(135deg, rgba(46, 204, 113, 0.3) 0%, rgba(39, 174, 96, 0.2) 100%)'
      : 'rgba(255, 255, 255, 0.05)'
  };
  border: 2px dashed ${props => 
    props.$dragOver 
      ? '#00ff88' 
      : props.$filled 
        ? '#2ecc71' 
        : 'rgba(255, 255, 255, 0.3)'
  };
  border-radius: 12px;
  transition: all 0.3s ease;
  position: relative;
  
  &:hover {
    border-color: ${props => props.$filled ? '#2ecc71' : 'rgba(255, 255, 255, 0.5)'};
    background: ${props => 
      props.$filled 
        ? 'linear-gradient(135deg, rgba(46, 204, 113, 0.35) 0%, rgba(39, 174, 96, 0.25) 100%)'
        : 'rgba(255, 255, 255, 0.08)'
    };
  }
`;

const SlotContent = styled.div`
  text-align: center;
  
  .placeholder {
    color: rgba(255, 255, 255, 0.5);
    font-style: italic;
    font-size: 0.9rem;
  }
  
  .component {
    color: white;
    
    .icon {
      font-size: 2rem;
      margin-bottom: 0.5rem;
      display: block;
    }
    
    .name {
      font-weight: 600;
      font-size: 1rem;
      margin-bottom: 0.3rem;
    }
    
    .description {
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.8);
    }
  }
`;

const RemoveButton = styled(motion.button)`
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: rgba(231, 76, 60, 0.8);
  border: none;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: white;
  font-size: 1rem;
  font-weight: bold;
`;

const ActionButtons = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
`;

const ActionButton = styled(motion.button)`
  padding: 0.8rem 2rem;
  border: none;
  border-radius: 25px;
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
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const SuccessMessage = styled(motion.div)`
  background: linear-gradient(135deg, rgba(46, 204, 113, 0.2) 0%, rgba(39, 174, 96, 0.1) 100%);
  border: 2px solid rgba(46, 204, 113, 0.5);
  border-radius: 15px;
  padding: 1.5rem;
  margin-top: 1rem;
  text-align: center;
  
  .title {
    font-size: 1.5rem;
    font-weight: bold;
    color: #2ecc71;
    margin-bottom: 0.5rem;
  }
  
  .description {
    font-size: 1rem;
    color: rgba(255, 255, 255, 0.9);
    line-height: 1.5;
  }
`;

const LSTMBuilder = () => {
  const [draggedComponent, setDraggedComponent] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const [placedComponents, setPlacedComponents] = useState(Array(6).fill(null));
  const [showSuccess, setShowSuccess] = useState(false);
  
  const dragStartPos = useRef({ x: 0, y: 0 });

  // LSTM网络层定义（正确顺序）
  const correctOrder = [
    { id: 'input', name: '输入层', description: '接收序列数据', icon: '📥' },
    { id: 'embedding', name: '嵌入层', description: '词汇向量化', icon: '🔤' },
    { id: 'lstm', name: 'LSTM层', description: '处理序列信息', icon: '🧠' },
    { id: 'dropout', name: 'Dropout层', description: '防止过拟合', icon: '🎯' },
    { id: 'dense', name: '全连接层', description: '特征映射', icon: '🔗' },
    { id: 'output', name: '输出层', description: '生成预测结果', icon: '📤' }
  ];

  // 组件库（打乱顺序）
  const components = [
    { id: 'dropout', name: 'Dropout层', description: '防止过拟合', icon: '🎯' },
    { id: 'lstm', name: 'LSTM层', description: '处理序列信息', icon: '🧠' },
    { id: 'output', name: '输出层', description: '生成预测结果', icon: '📤' },
    { id: 'input', name: '输入层', description: '接收序列数据', icon: '📥' },
    { id: 'dense', name: '全连接层', description: '特征映射', icon: '🔗' },
    { id: 'embedding', name: '嵌入层', description: '词汇向量化', icon: '🔤' }
  ];

  const handleDragStart = (e, component) => {
    setDraggedComponent(component);
    dragStartPos.current = { x: e.clientX, y: e.clientY };
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e, index) => {
    e.preventDefault();
    setDragOverIndex(null);
    
    if (draggedComponent && placedComponents[index] === null) {
      const newComponents = [...placedComponents];
      newComponents[index] = draggedComponent;
      setPlacedComponents(newComponents);
    }
    
    setDraggedComponent(null);
  };

  const removeComponent = (index) => {
    const newComponents = [...placedComponents];
    newComponents[index] = null;
    setPlacedComponents(newComponents);
    setShowSuccess(false);
  };

  const resetAll = () => {
    setPlacedComponents(Array(6).fill(null));
    setDraggedComponent(null);
    setDragOverIndex(null);
    setShowSuccess(false);
  };

  const checkOrder = () => {
    const isComplete = placedComponents.every((comp, index) => 
      comp && comp.id === correctOrder[index].id
    );

    if (isComplete) {
      setShowSuccess(true);
      return { 
        isComplete: true, 
        isCorrect: true, 
        message: '🎉 完美！您已正确构建了LSTM网络架构！' 
      };
    }

    const filledCount = placedComponents.filter(comp => comp !== null).length;
    if (filledCount === 0) {
      return { isComplete: false, isCorrect: false, message: '请开始拖拽组件构建LSTM网络' };
    }

    // 检查已放置组件的顺序是否正确
    let correctSoFar = true;
    for (let i = 0; i < placedComponents.length; i++) {
      if (placedComponents[i]) {
        if (placedComponents[i].id !== correctOrder[i].id) {
          correctSoFar = false;
          break;
        }
      }
    }

    if (correctSoFar) {
      return { 
        isComplete: false, 
        isCorrect: true, 
        message: `✅ 当前顺序正确，继续添加组件 (${filledCount}/6)` 
      };
    } else {
      return { 
        isComplete: false, 
        isCorrect: false, 
        message: `❌ 组件顺序不正确，请重新排列` 
      };
    }
  };

  const submitNetwork = () => {
    const orderCheck = checkOrder();
    
    if (orderCheck.isComplete && orderCheck.isCorrect) {
      setShowSuccess(true);
    } else {
      alert(`构建未完成或顺序不正确！\n\n${orderCheck.message}\n\n正确顺序：输入层 → 嵌入层 → LSTM层 → Dropout层 → 全连接层 → 输出层`);
    }
  };

  const orderStatus = checkOrder();

  return (
    <MainContainer>
      <Title>
        <h1>🧩 LSTM网络拼图构建</h1>
        <div className="subtitle">
          拖拽组件构建完整的LSTM网络
        </div>
        <div className="instruction">
          将左侧的网络层组件按正确顺序拖拽到右侧构建区域
        </div>
      </Title>

      <GameContainer>
        <ComponentLibrary>
          <LibraryTitle>🔧 组件库</LibraryTitle>
          <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginBottom: '1rem', textAlign: 'center' }}>
            拖拽下方组件到右侧
          </div>
          
          {components.map((component) => (
            <ComponentItem
              key={component.id}
              draggable
              onDragStart={(e) => handleDragStart(e, component)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: components.indexOf(component) * 0.1 }}
            >
              <span className="icon">{component.icon}</span>
              <div className="name">{component.name}</div>
              <div className="description">{component.description}</div>
            </ComponentItem>
          ))}
        </ComponentLibrary>

        <BuildArea>
          <NetworkTitle>🏗️ LSTM网络构建区</NetworkTitle>
          
          {correctOrder.map((step, index) => (
            <LayerSlot
              key={index}
              $filled={placedComponents[index] !== null}
              $dragOver={dragOverIndex === index}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, index)}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <SlotContent>
                {placedComponents[index] ? (
                  <div className="component">
                    <span className="icon">{placedComponents[index].icon}</span>
                    <div className="name">{placedComponents[index].name}</div>
                    <div className="description">{placedComponents[index].description}</div>
                  </div>
                ) : (
                  <div className="placeholder">
                    第{index + 1}层: {step.name}
                  </div>
                )}
              </SlotContent>
              
              {placedComponents[index] && (
                <RemoveButton
                  onClick={() => removeComponent(index)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  ×
                </RemoveButton>
              )}
            </LayerSlot>
          ))}

          {showSuccess && (
            <SuccessMessage
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="title">🎉 构建成功！</div>
              <div className="description">
                恭喜您成功构建了完整的LSTM网络架构！<br/>
                网络结构：输入层 → 嵌入层 → LSTM层 → Dropout层 → 全连接层 → 输出层<br/>
                这个架构可以有效处理序列数据并进行预测。
              </div>
            </SuccessMessage>
          )}
        </BuildArea>
      </GameContainer>

      <ActionButtons>
        <ActionButton
          $variant="success"
          onClick={submitNetwork}
          disabled={!orderStatus.isComplete}
          whileHover={{ scale: orderStatus.isComplete ? 1.05 : 1 }}
          whileTap={{ scale: orderStatus.isComplete ? 0.95 : 1 }}
        >
          🚀 提交网络
        </ActionButton>
        <ActionButton
          onClick={resetAll}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          🔄 重新开始
        </ActionButton>
      </ActionButtons>

      <div style={{ 
        marginTop: '1rem', 
        textAlign: 'center', 
        fontSize: '0.9rem', 
        color: orderStatus.isCorrect ? '#2ecc71' : '#e74c3c' 
      }}>
        {orderStatus.message}
      </div>
    </MainContainer>
  );
};

export default LSTMBuilder;