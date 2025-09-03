import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const PanelContainer = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ControlSection = styled.div`
  background: linear-gradient(45deg, #FFF3E0, #FFE0B2);
  border: 2px solid #FFB74D;
  border-radius: 15px;
  padding: 20px;
`;

const SectionTitle = styled.h3`
  color: #E65100;
  margin: 0 0 15px 0;
  font-size: 1.2rem;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ControlButton = styled(motion.button)`
  padding: 12px 20px;
  border: none;
  border-radius: 25px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s ease;
  
  ${props => {
    if (props.$variant === 'play') {
      return `
        background: linear-gradient(45deg, #4CAF50, #66BB6A);
        color: white;
        border: 2px solid #2E7D32;
        box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
        
        &:hover {
          box-shadow: 0 6px 16px rgba(76, 175, 80, 0.4);
          transform: translateY(-2px);
        }
      `;
    } else if (props.$variant === 'next') {
      return `
        background: linear-gradient(45deg, #2196F3, #42A5F5);
        color: white;
        border: 2px solid #1565C0;
        box-shadow: 0 4px 12px rgba(33, 150, 243, 0.3);
        
        &:hover {
          box-shadow: 0 6px 16px rgba(33, 150, 243, 0.4);
          transform: translateY(-2px);
        }
      `;
    } else {
      return `
        background: linear-gradient(45deg, #FF9800, #FFB74D);
        color: white;
        border: 2px solid #F57C00;
        box-shadow: 0 4px 12px rgba(255, 152, 0, 0.3);
        
        &:hover {
          box-shadow: 0 6px 16px rgba(255, 152, 0, 0.4);
          transform: translateY(-2px);
        }
      `;
    }
  }}
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
    box-shadow: none !important;
  }
`;

const ScenarioSelector = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ScenarioButton = styled(motion.button)`
  padding: 12px 15px;
  border: 2px solid #E65100;
  border-radius: 15px;
  background: ${props => props.$active 
    ? 'linear-gradient(45deg, #FF9800, #FFB74D)' 
    : 'rgba(255, 255, 255, 0.8)'
  };
  color: ${props => props.$active ? 'white' : '#E65100'};
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  text-align: left;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.$active 
      ? 'linear-gradient(45deg, #FF9800, #FFB74D)' 
      : 'rgba(255, 152, 0, 0.1)'
    };
    transform: translateX(4px);
  }
`;

const TipBox = styled(motion.div)`
  background: linear-gradient(45deg, #E8F5E8, #C8E6C9);
  border: 2px solid #4CAF50;
  border-radius: 15px;
  padding: 15px;
  text-align: center;
`;

const TipTitle = styled.h4`
  color: #2E7D32;
  margin: 0 0 10px 0;
  font-size: 1rem;
`;

const TipText = styled.p`
  color: #388E3C;
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.4;
`;

const ProgressBar = styled.div`
  background: rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  height: 8px;
  overflow: hidden;
  margin-top: 15px;
`;

const ProgressFill = styled(motion.div)`
  height: 100%;
  background: linear-gradient(45deg, #4CAF50, #66BB6A);
  border-radius: 10px;
`;

const stepTips = [
  '点击"开始播放"观看LSTM如何工作！',
  '遗忘门正在工作，丢掉不重要的信息',
  '输入门选择要记住的重要信息',
  '重要信息正在传送到输出位置',
  '输出门把结果告诉我们！',
  '太棒了！你已经理解了LSTM的基本原理'
];

function ControlPanel({ 
  scenarios, 
  currentScenario, 
  currentStep, 
  isPlaying, 
  onPlay, 
  onNext, 
  onReset, 
  onScenarioChange,
  showExplanation 
}) {
  const progress = showExplanation ? 100 : (currentStep / 5) * 100;
  
  return (
    <PanelContainer>
      <ControlSection>
        <SectionTitle>🎮 控制面板</SectionTitle>
        
        <ButtonGroup>
          <ControlButton
            $variant="play"
            onClick={onPlay}
            disabled={isPlaying}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ▶️ {isPlaying ? '播放中...' : '开始播放'}
          </ControlButton>
          
          <ControlButton
            $variant="next"
            onClick={onNext}
            disabled={!isPlaying || currentStep >= 4}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ⏭️ 下一步
          </ControlButton>
          
          <ControlButton
            $variant="reset"
            onClick={onReset}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🔄 重新开始
          </ControlButton>
        </ButtonGroup>

        <ProgressBar>
          <ProgressFill
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </ProgressBar>
      </ControlSection>

      <ControlSection>
        <SectionTitle>📚 选择故事</SectionTitle>
        
        <ScenarioSelector>
          {scenarios.map((scenario, index) => (
            <ScenarioButton
              key={scenario.id}
              $active={currentScenario === index}
              onClick={() => onScenarioChange(index)}
              disabled={isPlaying}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {index + 1}. {scenario.title}
            </ScenarioButton>
          ))}
        </ScenarioSelector>
      </ControlSection>

      <TipBox
        key={currentStep}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <TipTitle>💡 小提示</TipTitle>
        <TipText>
          {stepTips[showExplanation ? 5 : currentStep]}
        </TipText>
      </TipBox>

      <ControlSection>
        <SectionTitle>🎯 学习目标</SectionTitle>
        <div style={{ fontSize: '0.85rem', color: '#E65100', lineHeight: '1.5' }}>
          <div style={{ marginBottom: '8px' }}>
            ✅ 理解LSTM的三个门
          </div>
          <div style={{ marginBottom: '8px' }}>
            ✅ 学会信息的选择性记忆
          </div>
          <div style={{ marginBottom: '8px' }}>
            ✅ 掌握输入到输出的过程
          </div>
          <div>
            ✅ 用比喻理解复杂概念
          </div>
        </div>
      </ControlSection>
    </PanelContainer>
  );
}

export default ControlPanel;
















