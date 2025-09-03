import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const ChallengeContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 500px;
  gap: 20px;
`;

const TaskSelector = styled.div`
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
`;

const TaskButton = styled(motion.button)`
  padding: 10px 20px;
  border: 2px solid #667eea;
  border-radius: 20px;
  background: ${props => props.$active ? '#667eea' : 'transparent'};
  color: ${props => props.$active ? 'white' : '#667eea'};
  cursor: pointer;
  font-weight: 600;
  
  &:hover {
    background: #667eea;
    color: white;
  }
`;

const ChallengeArea = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 15px;
  padding: 30px;
  color: white;
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const SequenceDisplay = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 25px;
  margin-bottom: 25px;
  text-align: center;
  backdrop-filter: blur(10px);
`;

const SequenceItems = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin: 20px 0;
  flex-wrap: wrap;
`;

const SequenceItem = styled(motion.div)`
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  font-weight: bold;
  border: 2px solid rgba(255, 255, 255, 0.3);
`;

const QuestionMark = styled(motion.div)`
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  border: 3px dashed rgba(255, 255, 255, 0.6);
  color: rgba(255, 255, 255, 0.8);
`;

const AnswerSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  align-items: center;
`;

const AnswerInput = styled.input`
  padding: 12px 20px;
  border: none;
  border-radius: 25px;
  font-size: 16px;
  text-align: center;
  outline: none;
  width: 200px;
`;

const SubmitButton = styled(motion.button)`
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

const ResultDisplay = styled(motion.div)`
  background: ${props => props.$correct 
    ? 'rgba(76, 175, 80, 0.2)' 
    : 'rgba(244, 67, 54, 0.2)'
  };
  border: 2px solid ${props => props.$correct ? '#4CAF50' : '#f44336'};
  border-radius: 15px;
  padding: 20px;
  text-align: center;
  margin-top: 20px;
`;

const ScoreBoard = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  background: rgba(255, 255, 255, 0.9);
  padding: 15px;
  border-radius: 12px;
  color: #333;
  font-weight: 600;
  text-align: center;
`;

const challenges = [
  {
    id: 'numbers',
    name: '数字序列',
    sequences: [
      { pattern: [1, 2, 3, 4], answer: '5', description: '连续数字' },
      { pattern: [2, 4, 6, 8], answer: '10', description: '偶数序列' },
      { pattern: [1, 1, 2, 3], answer: '5', description: '斐波那契数列' },
      { pattern: [10, 9, 8, 7], answer: '6', description: '倒数序列' }
    ]
  },
  {
    id: 'letters',
    name: '字母模式',
    sequences: [
      { pattern: ['A', 'B', 'C', 'D'], answer: 'E', description: '字母顺序' },
      { pattern: ['A', 'C', 'E', 'G'], answer: 'I', description: '隔字母序列' },
      { pattern: ['Z', 'Y', 'X', 'W'], answer: 'V', description: '倒序字母' }
    ]
  },
  {
    id: 'chinese',
    name: '中文词汇',
    sequences: [
      { pattern: ['春', '夏', '秋'], answer: '冬', description: '四季循环' },
      { pattern: ['红', '橙', '黄'], answer: '绿', description: '彩虹颜色' },
      { pattern: ['东', '南', '西'], answer: '北', description: '方向顺序' }
    ]
  }
];

function SequenceChallenge({ onStatsUpdate }) {
  const [selectedChallenge, setSelectedChallenge] = useState(challenges[0]);
  const [currentSequence, setCurrentSequence] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);

  const handleChallengeChange = (challenge) => {
    setSelectedChallenge(challenge);
    setCurrentSequence(0);
    setUserAnswer('');
    setResult(null);
  };

  const submitAnswer = () => {
    const sequence = selectedChallenge.sequences[currentSequence];
    const isCorrect = userAnswer.trim().toLowerCase() === sequence.answer.toLowerCase();
    
    setResult({
      correct: isCorrect,
      expected: sequence.answer,
      explanation: sequence.description
    });
    
    setAttempts(prev => prev + 1);
    
    if (isCorrect) {
      setScore(prev => prev + 10);
      onStatsUpdate({
        score: 10,
        experience: 10,
        achievements: 0
      });
    }
  };

  const nextSequence = () => {
    if (currentSequence < selectedChallenge.sequences.length - 1) {
      setCurrentSequence(prev => prev + 1);
    } else {
      setCurrentSequence(0);
    }
    setUserAnswer('');
    setResult(null);
  };

  const currentSeq = selectedChallenge.sequences[currentSequence];

  return (
    <ChallengeContainer>
      <div style={{ textAlign: 'center' }}>
        <h3 style={{ color: '#333', marginBottom: '20px' }}>
          🎯 序列预测挑战
        </h3>
        
        <TaskSelector>
          {challenges.map((challenge) => (
            <TaskButton
              key={challenge.id}
              $active={selectedChallenge.id === challenge.id}
              onClick={() => handleChallengeChange(challenge)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {challenge.name}
            </TaskButton>
          ))}
        </TaskSelector>
      </div>

      <ChallengeArea>
        <ScoreBoard>
          <div>得分: {score}</div>
          <div>尝试: {attempts}</div>
          <div>正确率: {attempts > 0 ? Math.round((score / (attempts * 10)) * 100) : 0}%</div>
        </ScoreBoard>

        <SequenceDisplay>
          <h4 style={{ marginBottom: '20px' }}>
            找出规律，预测下一个元素
          </h4>
          
          <div style={{ fontSize: '14px', opacity: '0.8', marginBottom: '15px' }}>
            提示: {currentSeq.description}
          </div>

          <SequenceItems>
            {currentSeq.pattern.map((item, index) => (
              <SequenceItem
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
              >
                {item}
              </SequenceItem>
            ))}
            
            <motion.div
              style={{ fontSize: '1.5rem', margin: '0 10px', opacity: '0.7' }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              →
            </motion.div>
            
            <QuestionMark
              animate={{
                scale: [1, 1.1, 1],
                borderColor: ['rgba(255, 255, 255, 0.6)', 'rgba(255, 255, 255, 0.9)', 'rgba(255, 255, 255, 0.6)']
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              ?
            </QuestionMark>
          </SequenceItems>
        </SequenceDisplay>

        <AnswerSection>
          <AnswerInput
            type="text"
            placeholder="输入你的答案..."
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && submitAnswer()}
          />
          
          <div style={{ display: 'flex', gap: '15px' }}>
            <SubmitButton
              onClick={submitAnswer}
              disabled={!userAnswer.trim() || result !== null}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🚀 提交答案
            </SubmitButton>
            
            {result && (
              <SubmitButton
                onClick={nextSequence}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ➡️ 下一题
              </SubmitButton>
            )}
          </div>
        </AnswerSection>

        <AnimatePresence>
          {result && (
            <ResultDisplay
              $correct={result.correct}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
            >
              <div style={{ fontSize: '18px', marginBottom: '10px' }}>
                {result.correct ? '🎉 正确！' : '❌ 不正确'}
              </div>
              <div style={{ fontSize: '14px' }}>
                正确答案是: <strong>{result.expected}</strong>
              </div>
              <div style={{ fontSize: '12px', opacity: '0.8', marginTop: '8px' }}>
                规律解释: {result.explanation}
              </div>
            </ResultDisplay>
          )}
        </AnimatePresence>
      </ChallengeArea>
    </ChallengeContainer>
  );
}

export default SequenceChallenge;
















