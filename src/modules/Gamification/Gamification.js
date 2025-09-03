import React, { useState } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { motion } from 'framer-motion';
import MemoryGame from './components/MemoryGame';
import GateAssembly from './components/GateAssembly';
import SequenceChallenge from './components/SequenceChallenge';
import AchievementSystem from './components/AchievementSystem';

// 科技风格动画
const glow = keyframes`
  0%, 100% { box-shadow: 0 0 5px currentColor; }
  50% { box-shadow: 0 0 20px currentColor, 0 0 30px currentColor; }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.02); }
`;

const dataFlow = keyframes`
  0% { transform: translateX(-100%); opacity: 0; }
  50% { opacity: 1; }
  100% { transform: translateX(100%); opacity: 0; }
`;

const GamificationContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #16213e 100%);
  color: #ffffff;
  padding: 2rem;
  overflow: hidden;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 50%, rgba(0, 255, 136, 0.03) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 107, 107, 0.03) 0%, transparent 50%),
      radial-gradient(circle at 40% 80%, rgba(78, 205, 196, 0.03) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled(motion.h1)`
  font-size: 3.5rem;
  color: white;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #00ff88, #4ecdc4, #ff6b6b);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 900;
  letter-spacing: 2px;
  ${css`animation: ${glow} 3s ease-in-out infinite;`}
`;

const Description = styled(motion.p)`
  font-size: 1.2rem;
  color: #b0b0b0;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
`;

const GameSelector = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
`;

const GameCard = styled(motion.div)`
  background: rgba(20, 20, 40, 0.8);
  border: 1px solid ${props => {
    const colors = ['#00ff88', '#4ecdc4', '#ff6b6b', '#ffd700'];
    return colors[props.$index % colors.length];
  }};
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${props => {
      const colors = ['#00ff88', '#4ecdc4', '#ff6b6b', '#ffd700'];
      return `linear-gradient(90deg, ${colors[props.$index % colors.length]}, transparent)`;
    }};
    ${css`animation: ${dataFlow} 3s ease-in-out infinite;`}
  }
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
    ${css`animation: ${pulse} 2s ease-in-out infinite;`}
  }

  ${props => props.$active && css`
    border-color: #00ff88;
    box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
    animation: ${pulse} 2s ease-in-out infinite;
  `}
`;

const GameIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
  color: ${props => {
    const colors = ['#00ff88', '#4ecdc4', '#ff6b6b', '#ffd700'];
    return colors[props.$index % colors.length];
  }};
`;

const GameTitle = styled.h3`
  color: #fff;
  margin-bottom: 1rem;
  font-size: 1.5rem;
  font-weight: 700;
`;

const GameDescription = styled.p`
  color: #b0b0b0;
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 1.5rem;
`;

const GameStats = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: #4ecdc4;
  background: rgba(78, 205, 196, 0.1);
  padding: 0.8rem;
  border-radius: 10px;
  border: 1px solid rgba(78, 205, 196, 0.3);
`;

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
`;

const StatLabel = styled.span`
  font-size: 0.7rem;
  opacity: 0.8;
`;

const StatValue = styled.span`
  font-weight: bold;
  color: #00ff88;
`;

const ContentArea = styled(motion.div)`
  background: rgba(20, 20, 40, 0.8);
  border: 1px solid rgba(78, 205, 196, 0.3);
  border-radius: 20px;
  padding: 2rem;
  backdrop-filter: blur(15px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  min-height: 600px;
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #4ecdc4, #00ff88);
    ${css`animation: ${dataFlow} 2s ease-in-out infinite;`}
  }
`;

const BackButton = styled(motion.button)`
  padding: 1rem 2rem;
  background: rgba(255, 107, 107, 0.2);
  color: #ff6b6b;
  border: 2px solid #ff6b6b;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 2rem;
  transition: all 0.3s ease;
  backdrop-filter: blur(5px);

  &:hover {
    background: rgba(255, 107, 107, 0.3);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(255, 107, 107, 0.3);
  }
`;

const SectionLabel = styled.div`
  position: absolute;
  top: -12px;
  left: 20px;
  background: rgba(20, 20, 40, 0.9);
  color: #4ecdc4;
  padding: 0.5rem 1rem;
  border-radius: 15px;
  font-size: 0.9rem;
  font-weight: bold;
  border: 1px solid #4ecdc4;
  backdrop-filter: blur(5px);
`;

function Gamification() {
  const [currentGame, setCurrentGame] = useState(null);

  const games = [
    {
      id: 'memory',
      icon: '🧠',
      title: '记忆力挑战',
      description: '通过记忆游戏理解LSTM的记忆机制，训练你的短期和长期记忆能力。',
      component: MemoryGame,
      stats: { difficulty: '简单', time: '5分钟', points: '100' }
    },
    {
      id: 'assembly',
      icon: '🔧',
      title: '门控组装',
      description: '拖拽组装LSTM的各个门控单元，学习网络结构和信息流向。',
      component: GateAssembly,
      stats: { difficulty: '中等', time: '10分钟', points: '200' }
    },
    {
      id: 'sequence',
      icon: '🎯',
      title: '序列预测',
      description: '挑战序列预测任务，体验LSTM处理时间序列数据的强大能力。',
      component: SequenceChallenge,
      stats: { difficulty: '困难', time: '15分钟', points: '300' }
    },
    {
      id: 'achievement',
      icon: '🏆',
      title: '成就系统',
      description: '查看学习进度，解锁成就徽章，与其他学习者比较成绩。',
      component: AchievementSystem,
      stats: { difficulty: '查看', time: '随时', points: '∞' }
    }
  ];

  const handleGameSelect = (game) => {
    setCurrentGame(game);
  };

  const handleBackToMenu = () => {
    setCurrentGame(null);
  };

  const ActiveComponent = currentGame?.component;

  return (
    <GamificationContainer>
      <Header>
        <Title
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          🎮 游戏化学习
        </Title>
        <Description
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          通过趣味游戏巩固LSTM知识，在娱乐中深化理解，解锁成就获得学习动力！
        </Description>
      </Header>

      {!currentGame ? (
        <GameSelector>
          {games.map((game, index) => (
            <GameCard
              key={game.id}
              $index={index}
              onClick={() => handleGameSelect(game)}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <GameIcon $index={index}>{game.icon}</GameIcon>
              <GameTitle>{game.title}</GameTitle>
              <GameDescription>{game.description}</GameDescription>
              <GameStats>
                <StatItem>
                  <StatLabel>难度</StatLabel>
                  <StatValue>{game.stats.difficulty}</StatValue>
                </StatItem>
                <StatItem>
                  <StatLabel>时长</StatLabel>
                  <StatValue>{game.stats.time}</StatValue>
                </StatItem>
                <StatItem>
                  <StatLabel>积分</StatLabel>
                  <StatValue>{game.stats.points}</StatValue>
                </StatItem>
              </GameStats>
            </GameCard>
          ))}
        </GameSelector>
      ) : (
        <ContentArea
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <SectionLabel>🎮 {currentGame.title}</SectionLabel>
          <BackButton
            onClick={handleBackToMenu}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ← 返回游戏选择
          </BackButton>
          {ActiveComponent && <ActiveComponent />}
        </ContentArea>
      )}
    </GamificationContainer>
  );
}

export default Gamification;