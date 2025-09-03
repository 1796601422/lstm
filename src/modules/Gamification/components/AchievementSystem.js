import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const AchievementContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 500px;
  gap: 20px;
`;

const StatsOverview = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
  margin-bottom: 20px;
`;

const StatCard = styled(motion.div)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 5px;
`;

const StatLabel = styled.div`
  font-size: 12px;
  opacity: 0.9;
`;

const AchievementGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  flex: 1;
  overflow-y: auto;
  padding-right: 10px;
`;

const AchievementCard = styled(motion.div)`
  background: white;
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  border-left: 4px solid ${props => props.$unlocked ? '#4CAF50' : '#ddd'};
  opacity: ${props => props.$unlocked ? 1 : 0.6};
`;

const AchievementHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
`;

const AchievementIcon = styled.div`
  font-size: 2.5rem;
  filter: ${props => props.$unlocked ? 'none' : 'grayscale(100%)'};
`;

const AchievementInfo = styled.div`
  flex: 1;
`;

const AchievementTitle = styled.h4`
  color: #333;
  margin: 0 0 5px 0;
  font-size: 1.1rem;
`;

const AchievementDescription = styled.p`
  color: #666;
  margin: 0;
  font-size: 13px;
  line-height: 1.4;
`;

const AchievementProgress = styled.div`
  margin-top: 15px;
`;

const ProgressBar = styled.div`
  background: #f0f0f0;
  border-radius: 10px;
  height: 8px;
  overflow: hidden;
  margin-bottom: 8px;
`;

const ProgressFill = styled(motion.div)`
  background: linear-gradient(90deg, #4CAF50, #8BC34A);
  height: 100%;
  border-radius: 10px;
`;

const ProgressText = styled.div`
  font-size: 11px;
  color: #666;
  text-align: center;
`;

const Badge = styled(motion.div)`
  position: absolute;
  top: 10px;
  right: 10px;
  background: #4CAF50;
  color: white;
  padding: 5px 10px;
  border-radius: 15px;
  font-size: 10px;
  font-weight: bold;
`;

const achievements = [
  {
    id: 'first_steps',
    title: '初学者',
    description: '完成第一个概念学习模块',
    icon: '🎓',
    requirement: 'Complete concept intro',
    progress: 100,
    unlocked: true
  },
  {
    id: 'visualizer',
    title: '可视化专家',
    description: '观看所有LSTM可视化演示',
    icon: '👁️',
    requirement: 'View all visualizations',
    progress: 75,
    unlocked: false
  },
  {
    id: 'experimenter',
    title: '实验达人',
    description: '在交互模块中进行10次实验',
    icon: '🔬',
    requirement: '10 experiments',
    progress: 60,
    unlocked: false
  },
  {
    id: 'memory_master',
    title: '记忆大师',
    description: '在记忆游戏中获得满分',
    icon: '🧠',
    requirement: 'Perfect memory game',
    progress: 80,
    unlocked: false
  },
  {
    id: 'gate_engineer',
    title: '门控工程师',
    description: '正确组装LSTM所有门控',
    icon: '🔧',
    requirement: 'Complete gate assembly',
    progress: 90,
    unlocked: true
  },
  {
    id: 'sequence_prophet',
    title: '序列预言家',
    description: '连续预测5个序列正确',
    icon: '🔮',
    requirement: '5 correct predictions',
    progress: 40,
    unlocked: false
  },
  {
    id: 'lstm_scholar',
    title: 'LSTM学者',
    description: '完成所有学习模块',
    icon: '📚',
    requirement: 'Complete all modules',
    progress: 70,
    unlocked: false
  },
  {
    id: 'neural_architect',
    title: '神经网络架构师',
    description: '成功构建3个不同的LSTM网络',
    icon: '🏗️',
    requirement: 'Build 3 networks',
    progress: 33,
    unlocked: false
  },
  {
    id: 'persistence',
    title: '坚持不懈',
    description: '连续学习7天',
    icon: '💪',
    requirement: '7 day streak',
    progress: 57,
    unlocked: false
  }
];

function AchievementSystem({ playerStats }) {
  const [filter, setFilter] = useState('all'); // all, unlocked, locked

  const filteredAchievements = achievements.filter(achievement => {
    if (filter === 'unlocked') return achievement.unlocked;
    if (filter === 'locked') return !achievement.unlocked;
    return true;
  });

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalExperience = achievements
    .filter(a => a.unlocked)
    .reduce((total, a) => total + (a.progress === 100 ? 50 : 0), 0);

  return (
    <AchievementContainer>
      <StatsOverview>
        <StatCard whileHover={{ scale: 1.05 }}>
          <StatValue>{playerStats?.level || 1}</StatValue>
          <StatLabel>当前等级</StatLabel>
        </StatCard>
        <StatCard whileHover={{ scale: 1.05 }}>
          <StatValue>{unlockedCount}</StatValue>
          <StatLabel>解锁成就</StatLabel>
        </StatCard>
        <StatCard whileHover={{ scale: 1.05 }}>
          <StatValue>{totalExperience}</StatValue>
          <StatLabel>总经验值</StatLabel>
        </StatCard>
        <StatCard whileHover={{ scale: 1.05 }}>
          <StatValue>{Math.round((unlockedCount / achievements.length) * 100)}%</StatValue>
          <StatLabel>完成度</StatLabel>
        </StatCard>
      </StatsOverview>

      <div style={{ 
        display: 'flex', 
        gap: '10px', 
        marginBottom: '20px',
        justifyContent: 'center'
      }}>
        {['all', 'unlocked', 'locked'].map(filterType => (
          <motion.button
            key={filterType}
            onClick={() => setFilter(filterType)}
            style={{
              padding: '8px 16px',
              border: '2px solid #667eea',
              borderRadius: '20px',
              background: filter === filterType ? '#667eea' : 'transparent',
              color: filter === filterType ? 'white' : '#667eea',
              cursor: 'pointer',
              fontWeight: '600'
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {filterType === 'all' && '全部'}
            {filterType === 'unlocked' && '已解锁'}
            {filterType === 'locked' && '未解锁'}
          </motion.button>
        ))}
      </div>

      <AchievementGrid>
        {filteredAchievements.map((achievement, index) => (
          <AchievementCard
            key={achievement.id}
            $unlocked={achievement.unlocked}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            style={{ position: 'relative' }}
          >
            {achievement.unlocked && (
              <Badge
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                已解锁
              </Badge>
            )}

            <AchievementHeader>
              <AchievementIcon $unlocked={achievement.unlocked}>
                {achievement.icon}
              </AchievementIcon>
              <AchievementInfo>
                <AchievementTitle>{achievement.title}</AchievementTitle>
                <AchievementDescription>
                  {achievement.description}
                </AchievementDescription>
              </AchievementInfo>
            </AchievementHeader>

            <AchievementProgress>
              <ProgressBar>
                <ProgressFill
                  initial={{ width: 0 }}
                  animate={{ width: `${achievement.progress}%` }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                />
              </ProgressBar>
              <ProgressText>
                进度: {achievement.progress}% ({achievement.requirement})
              </ProgressText>
            </AchievementProgress>
          </AchievementCard>
        ))}
      </AchievementGrid>
    </AchievementContainer>
  );
}

export default AchievementSystem;
















