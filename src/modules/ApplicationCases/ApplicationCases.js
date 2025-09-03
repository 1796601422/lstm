import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import StockPrediction from './components/StockPrediction';
import AutonomousDriving from './components/AutonomousDriving';

const ApplicationContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  color: #ffffff;
  padding: 2rem;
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
      radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 40% 80%, rgba(255, 255, 255, 0.05) 0%, transparent 50%);
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Title = styled(motion.h1)`
  font-size: 3.5rem;
  font-weight: 900;
  background: linear-gradient(45deg, #ffffff, #a8edea, #fed6e3);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  line-height: 1.1;
  text-align: center;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
  
  @media (max-width: 480px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 3rem;
  line-height: 1.6;
  text-align: center;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
    margin-bottom: 2rem;
  }
`;

const TabContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 3rem;
  gap: 1.5rem;
  flex-wrap: wrap;
`;

const Tab = styled(motion.button)`
  background: ${props => 
    props.$active 
      ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
      : 'rgba(255, 255, 255, 0.1)'
  };
  color: white;
  border: 2px solid ${props => 
    props.$active 
      ? '#667eea' 
      : 'rgba(255, 255, 255, 0.2)'
  };
  border-radius: 25px;
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  box-shadow: ${props => 
    props.$active 
      ? '0 10px 30px rgba(102, 126, 234, 0.3)' 
      : '0 5px 15px rgba(255, 255, 255, 0.1)'
  };
  position: relative;
  overflow: hidden;
  
  &:hover {
    background: ${props => 
      props.$active 
        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
        : 'rgba(255, 255, 255, 0.2)'
    };
    transform: translateY(-2px);
    box-shadow: 0 15px 40px rgba(102, 126, 234, 0.4);
  }
  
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
  
  @media (max-width: 768px) {
    padding: 1rem 2rem;
    font-size: 1rem;
  }
`;

const ContentArea = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 20px;
  padding: 3rem;
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  max-width: 1400px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    padding: 2rem;
    border-radius: 15px;
  }
`;

function ApplicationCases() {
  const [activeTab, setActiveTab] = useState('stock');

  const tabs = [
    { 
      id: 'stock', 
      label: '📈 股票价格预测', 
      component: StockPrediction,
      description: '基于历史股价数据预测未来走势'
    },
    { 
      id: 'autonomous', 
      label: '🚗 自动驾驶轨迹预测', 
      component: AutonomousDriving,
      description: '预测前方车辆的行驶轨迹'
    }
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;
  const activeDescription = tabs.find(tab => tab.id === activeTab)?.description;

  return (
    <ApplicationContainer>
      <Title
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        🎯 LSTM 应用案例
      </Title>

      <Subtitle
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        探索 LSTM 在金融预测和自动驾驶领域的实际应用，体验深度学习的强大时序建模能力
      </Subtitle>

      <TabContainer>
        {tabs.map(tab => (
          <Tab
            key={tab.id}
            $active={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title={tab.description}
          >
            {tab.label}
          </Tab>
        ))}
      </TabContainer>

      <ContentArea
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {ActiveComponent && <ActiveComponent />}
      </ContentArea>
    </ApplicationContainer>
  );
}

export default ApplicationCases;









