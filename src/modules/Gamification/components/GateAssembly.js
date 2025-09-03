import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const AssemblyContainer = styled.div`
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 30px;
  height: 500px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    height: auto;
  }
`;

const ComponentBox = styled.div`
  background: #f8f9fa;
  border-radius: 15px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const DraggableComponent = styled(motion.div)`
  background: white;
  border-radius: 12px;
  padding: 15px;
  text-align: center;
  cursor: grab;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 2px solid transparent;
  
  &:hover {
    border-color: #667eea;
  }
  
  &:active {
    cursor: grabbing;
  }
`;

const AssemblyArea = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 15px;
  padding: 30px;
  position: relative;
`;

const LSTMCell = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 30px;
  height: 100%;
  backdrop-filter: blur(10px);
  border: 3px dashed rgba(255, 255, 255, 0.3);
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
`;

const GateSlot = styled(motion.div)`
  width: 150px;
  height: 80px;
  border: 3px dashed ${props => props.$filled ? '#4CAF50' : 'rgba(255, 255, 255, 0.5)'};
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.$filled 
    ? 'rgba(76, 175, 80, 0.2)' 
    : 'rgba(255, 255, 255, 0.1)'
  };
  color: white;
  font-weight: 600;
  text-align: center;
  position: relative;
`;

const PlacedGate = styled(motion.div)`
  background: rgba(255, 255, 255, 0.9);
  color: #333;
  padding: 15px;
  border-radius: 12px;
  text-align: center;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  cursor: move;
`;

const ScoreDisplay = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  background: rgba(255, 255, 255, 0.9);
  padding: 15px;
  border-radius: 12px;
  text-align: center;
  color: #333;
  font-weight: 600;
`;

const CheckButton = styled(motion.button)`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  padding: 12px 30px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.5);
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  
  &:hover {
    background: rgba(255, 255, 255, 0.3);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const components = [
  { id: 'forget', name: '遗忘门', icon: '🚪🗑️', description: '决定忘记什么' },
  { id: 'input', name: '输入门', icon: '🚪📥', description: '决定记住什么' },
  { id: 'output', name: '输出门', icon: '🚪📤', description: '决定输出什么' },
  { id: 'cell', name: '细胞状态', icon: '🧠', description: '长期记忆存储' }
];

const correctOrder = ['forget', 'input', 'cell', 'output'];

function GateAssembly({ onStatsUpdate }) {
  const [placedGates, setPlacedGates] = useState({});
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);

  const handleDrop = (gateType, slotIndex) => {
    setPlacedGates(prev => ({
      ...prev,
      [slotIndex]: gateType
    }));
  };

  const handleDragStart = (e, component) => {
    e.dataTransfer.setData('componentId', component.id);
  };

  const handleSlotDragOver = (e) => {
    e.preventDefault();
  };

  const handleSlotDrop = (e, slotIndex) => {
    e.preventDefault();
    const componentId = e.dataTransfer.getData('componentId');
    handleDrop(componentId, slotIndex);
  };

  const checkAssembly = () => {
    setAttempts(prev => prev + 1);
    
    let correctPlacements = 0;
    correctOrder.forEach((correctGate, index) => {
      if (placedGates[index] === correctGate) {
        correctPlacements++;
      }
    });

    const newScore = (correctPlacements / correctOrder.length) * 100;
    setScore(newScore);

    if (correctPlacements === correctOrder.length) {
      setGameCompleted(true);
      onStatsUpdate({
        score: newScore,
        experience: 50,
        achievements: 1
      });
      alert('🎉 完美组装！LSTM门控组装成功！');
    } else {
      alert(`${correctPlacements}/${correctOrder.length} 个门放置正确，继续努力！`);
    }
  };

  const resetGame = () => {
    setPlacedGates({});
    setScore(0);
    setAttempts(0);
    setGameCompleted(false);
  };

  const slotLabels = ['第一步', '第二步', '第三步', '第四步'];

  return (
    <AssemblyContainer>
      <ComponentBox>
        <h3 style={{ color: '#333', marginBottom: '15px', textAlign: 'center' }}>
          🔧 组件库
        </h3>
        
        {components.map((component) => (
          <DraggableComponent
            key={component.id}
            draggable
            onDragStart={(e) => handleDragStart(e, component)}
            whileHover={{ scale: 1.05 }}
            whileDrag={{ scale: 1.1 }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>
              {component.icon}
            </div>
            <div style={{ 
              color: '#333', 
              fontWeight: '600',
              marginBottom: '5px'
            }}>
              {component.name}
            </div>
            <div style={{ 
              color: '#666', 
              fontSize: '11px',
              lineHeight: '1.2'
            }}>
              {component.description}
            </div>
          </DraggableComponent>
        ))}

        <div style={{
          marginTop: '20px',
          padding: '15px',
          background: 'rgba(102, 126, 234, 0.1)',
          borderRadius: '8px',
          fontSize: '11px',
          color: '#666',
          lineHeight: '1.4'
        }}>
          💡 <strong>提示：</strong><br/>
          按照LSTM的工作流程拖拽组件到正确位置！
        </div>
      </ComponentBox>

      <AssemblyArea>
        <ScoreDisplay>
          <div>得分: {Math.round(score)}</div>
          <div>尝试: {attempts}</div>
        </ScoreDisplay>

        <LSTMCell>
          <h3 style={{ color: 'white', textAlign: 'center', marginBottom: '30px' }}>
            🏗️ LSTM单元组装区
          </h3>

          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '25px',
            width: '100%',
            alignItems: 'center'
          }}>
            {correctOrder.map((correctGate, index) => (
              <GateSlot
                key={index}
                $filled={!!placedGates[index]}
                onDragOver={handleSlotDragOver}
                onDrop={(e) => handleSlotDrop(e, index)}
                whileHover={{ scale: 1.02 }}
              >
                {placedGates[index] ? (
                  <PlacedGate
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div style={{ fontSize: '1.5rem', marginBottom: '5px' }}>
                      {components.find(c => c.id === placedGates[index])?.icon}
                    </div>
                    {components.find(c => c.id === placedGates[index])?.name}
                  </PlacedGate>
                ) : (
                  <div>
                    <div style={{ fontSize: '12px', opacity: '0.7' }}>
                      {slotLabels[index]}
                    </div>
                    <div style={{ fontSize: '10px', opacity: '0.5' }}>
                      拖拽组件到这里
                    </div>
                  </div>
                )}
              </GateSlot>
            ))}
          </div>
        </LSTMCell>

        <CheckButton
          onClick={checkAssembly}
          disabled={Object.keys(placedGates).length < 4}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {gameCompleted ? '🎉 已完成' : '✅ 检查组装'}
        </CheckButton>

        {gameCompleted && (
          <motion.button
            style={{
              position: 'absolute',
              bottom: '20px',
              right: '20px',
              padding: '10px 20px',
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              border: '2px solid rgba(255, 255, 255, 0.5)',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
            onClick={resetGame}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            🔄 重新挑战
          </motion.button>
        )}
      </AssemblyArea>
    </AssemblyContainer>
  );
}

export default GateAssembly;
