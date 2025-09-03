import React from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const StoryContainer = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const StoryTitle = styled.h2`
  color: #F57C00;
  font-size: 1.5rem;
  text-align: center;
  margin: 0;
  padding: 10px;
  background: linear-gradient(45deg, #FFF8E1, #FFECB3);
  border-radius: 15px;
  border: 2px solid #FFB74D;
`;

const Character = styled(motion.div)`
  text-align: center;
  padding: 15px;
  background: linear-gradient(45deg, #E8F5E8, #C8E6C9);
  border-radius: 15px;
  border: 2px solid #81C784;
`;

const CharacterImage = styled.div`
  font-size: 3rem;
  margin-bottom: 10px;
`;

const CharacterName = styled.h3`
  color: #2E7D32;
  margin: 0 0 8px 0;
  font-size: 1.2rem;
`;

const CharacterDescription = styled.p`
  color: #4CAF50;
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.4;
`;

const StoryContent = styled(motion.div)`
  flex: 1;
  background: linear-gradient(45deg, #F3E5F5, #E1BEE7);
  border-radius: 15px;
  padding: 20px;
  border: 2px solid #CE93D8;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const InputSection = styled.div`
  background: rgba(255, 255, 255, 0.8);
  padding: 15px;
  border-radius: 10px;
  border: 2px solid #9C27B0;
`;

const SectionTitle = styled.h4`
  color: #6A1B9A;
  margin: 0 0 10px 0;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const InfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const InfoItem = styled(motion.div)`
  padding: 8px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  text-align: center;
  
  ${props => props.$important ? `
    background: linear-gradient(45deg, #FFCDD2, #F8BBD9);
    color: #C2185B;
    border: 2px solid #E91E63;
  ` : `
    background: linear-gradient(45deg, #F5F5F5, #EEEEEE);
    color: #757575;
    border: 2px solid #BDBDBD;
  `}
`;

const StepIndicator = styled.div`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 15px;
`;

const Step = styled(motion.div)`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
  border: 2px solid;
  
  ${props => {
    if (props.$active) {
      return `
        background: linear-gradient(45deg, #4CAF50, #66BB6A);
        color: white;
        border-color: #2E7D32;
        box-shadow: 0 0 10px rgba(76, 175, 80, 0.5);
      `;
    } else if (props.$completed) {
      return `
        background: linear-gradient(45deg, #2196F3, #42A5F5);
        color: white;
        border-color: #1565C0;
      `;
    } else {
      return `
        background: white;
        color: #999;
        border-color: #DDD;
      `;
    }
  }}
`;

const ExplanationBox = styled(motion.div)`
  background: linear-gradient(45deg, #E8F5E8, #C8E6C9);
  border: 3px solid #4CAF50;
  border-radius: 15px;
  padding: 20px;
  margin-top: 15px;
  text-align: center;
`;

const ExplanationTitle = styled.h4`
  color: #2E7D32;
  margin: 0 0 12px 0;
  font-size: 1.1rem;
`;

const ExplanationText = styled.p`
  color: #388E3C;
  margin: 0;
  line-height: 1.5;
  font-size: 0.95rem;
`;

const steps = [
  { id: 0, name: '输入', icon: '📝' },
  { id: 1, name: '遗忘', icon: '🗑️' },
  { id: 2, name: '选择', icon: '✨' },
  { id: 3, name: '移动', icon: '➡️' },
  { id: 4, name: '输出', icon: '💬' }
];

function StoryTeller({ scenario, currentStep, isPlaying, showExplanation }) {
  return (
    <StoryContainer>
      <StoryTitle>📖 {scenario.title}</StoryTitle>
      
      <Character
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <CharacterImage>🧠</CharacterImage>
        <CharacterName>聪明的LSTM小助手</CharacterName>
        <CharacterDescription>
          我是专门帮你记住重要事情的小助手！
        </CharacterDescription>
      </Character>

      <StoryContent
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <InputSection>
          <SectionTitle>
            📝 今天发生的事情：
          </SectionTitle>
          <div style={{ 
            color: '#6A1B9A', 
            fontSize: '0.9rem',
            lineHeight: '1.4',
            fontStyle: 'italic'
          }}>
            "{scenario.input}"
          </div>
        </InputSection>

        <InputSection>
          <SectionTitle>
            ⭐ 重要信息：
          </SectionTitle>
          <InfoList>
            {scenario.importantInfo.map((info, index) => (
              <InfoItem
                key={`important-${index}`}
                $important={true}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                {info}
              </InfoItem>
            ))}
          </InfoList>
        </InputSection>

        <InputSection>
          <SectionTitle>
            🗑️ 普通信息：
          </SectionTitle>
          <InfoList>
            {scenario.unimportantInfo.map((info, index) => (
              <InfoItem
                key={`unimportant-${index}`}
                $important={false}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (scenario.importantInfo.length + index) * 0.2 }}
              >
                {info}
              </InfoItem>
            ))}
          </InfoList>
        </InputSection>

        <StepIndicator>
          {steps.map((step) => (
            <Step
              key={step.id}
              $active={isPlaying && currentStep === step.id}
              $completed={currentStep > step.id}
              whileHover={{ scale: 1.1 }}
              title={step.name}
            >
              {step.icon}
            </Step>
          ))}
        </StepIndicator>
      </StoryContent>

      <AnimatePresence>
        {showExplanation && (
          <ExplanationBox
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            <ExplanationTitle>🎯 这就是LSTM的魔法！</ExplanationTitle>
            <ExplanationText>
              {scenario.explanation}
            </ExplanationText>
          </ExplanationBox>
        )}
      </AnimatePresence>
    </StoryContainer>
  );
}

export default StoryTeller;
















