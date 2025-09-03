import React, { useState } from 'react';
// import { Routes, Route } from 'react-router-dom'; // 暂时注释掉未使用的导入
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import Home from './components/Home';
import ConceptIntro from './modules/ConceptIntro/ConceptIntro';
import DeepExploration from './modules/DeepExploration/DeepExploration';
import Visualization from './modules/Visualization/Visualization';
import Interactive from './modules/Interactive/Interactive';
import ApplicationCases from './modules/ApplicationCases/ApplicationCases';

// 主容器
const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  display: flex;
  font-family: 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, sans-serif;
  overflow: hidden;
`;

// 左侧导航栏
const Sidebar = styled(motion.div)`
  width: 280px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border-right: 1px solid rgba(255, 255, 255, 0.2);
  padding: 2rem 0;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 10;
  
  @media (max-width: 768px) {
    width: ${props => props.$isOpen ? '280px' : '0'};
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    transform: translateX(${props => props.$isOpen ? '0' : '-100%'});
    transition: transform 0.3s ease;
  }
`;

// 应用标题
const AppTitle = styled.div`
  padding: 0 2rem 2rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 2rem;
`;

const Logo = styled.div`
  background: linear-gradient(45deg, #667eea, #764ba2);
  color: white;
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const TitleText = styled.h1`
  color: white;
  font-size: 1.3rem;
  font-weight: 600;
  margin: 0;
  line-height: 1.2;
`;

const Subtitle = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  margin: 0.5rem 0 0;
`;

// 导航菜单
const NavigationMenu = styled.nav`
  flex: 1;
  padding: 0 1rem;
`;

const MenuSection = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3`
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.8rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin: 0 0 1rem 1rem;
`;

const MenuItem = styled(motion.div)`
  margin-bottom: 0.5rem;
`;

const MenuButton = styled.button`
  width: 100%;
  padding: 1rem 1.5rem;
  border: none;
  border-radius: 12px;
  background: ${props => props.$active ? 
    'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))' : 
    'transparent'
  };
  color: ${props => props.$active ? 'white' : 'rgba(255, 255, 255, 0.8)'};
  text-align: left;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.95rem;
  font-weight: 500;
  backdrop-filter: ${props => props.$active ? 'blur(10px)' : 'none'};
  border: 1px solid ${props => props.$active ? 'rgba(255, 255, 255, 0.3)' : 'transparent'};
  
  &:hover {
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05));
    color: white;
    transform: translateX(4px);
  }
`;

const MenuIcon = styled.span`
  font-size: 1.2rem;
  width: 24px;
  text-align: center;
`;

const MenuLabel = styled.span`
  flex: 1;
`;

const MenuDescription = styled.div`
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 0.3rem;
`;

// 主内容区域
const MainContent = styled.div`
  flex: 1;
  height: 100vh;
  overflow-y: auto;
  position: relative;
  
  @media (max-width: 768px) {
    margin-left: 0;
  }
`;

// 移动端菜单按钮
const MobileMenuButton = styled.button`
  display: none;
  position: fixed;
  top: 1rem;
  left: 1rem;
  z-index: 20;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  color: white;
  padding: 0.5rem;
  cursor: pointer;
  backdrop-filter: blur(10px);
  
  @media (max-width: 768px) {
    display: block;
  }
`;

// 移动端遮罩层
const MobileOverlay = styled(motion.div)`
  display: none;
  
  @media (max-width: 768px) {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 5;
    backdrop-filter: blur(2px);
  }
`;

// 模块数据
const modules = [
  {
    id: 'home',
    icon: '🏠',
    label: '首页',
    description: '平台介绍与导览',
    component: Home,
    category: 'overview'
  },
  {
    id: 'concept',
    icon: '🧠',
    label: '概念引入',
    description: '记忆与遗忘的比喻',
    component: ConceptIntro,
    category: 'learning'
  },
  {
    id: 'deep-exploration',
    icon: '🔍',
    label: '深层探究',
    description: '文本预测交互实验',
    component: DeepExploration,
    category: 'learning'
  },
  {
    id: 'visualization',
    label: '结构可视化',
    icon: '🔬',
    description: 'LSTM内部结构探索',
    component: Visualization,
    category: 'learning'
  },
  {
    id: 'interactive',
    icon: '🎮',
    label: '交互体验',
    description: '参数调节与实时预测',
    component: Interactive,
    category: 'practice'
  },
  {
    id: 'applications',
    icon: '🎯',
    label: '应用案例',
    description: '股票预测与自动驾驶',
    component: ApplicationCases,
    category: 'practice'
  }
];

const categories = {
  overview: '平台概览',
  learning: '理论学习',
  practice: '实践应用'
};

function App() {
  const [activeModule, setActiveModule] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentModule = modules.find(m => m.id === activeModule);
  const ActiveComponent = currentModule?.component || Home;

  const groupedModules = modules.reduce((acc, module) => {
    if (!acc[module.category]) {
      acc[module.category] = [];
    }
    acc[module.category].push(module);
    return acc;
  }, {});

  return (
    <AppContainer>
      {/* 移动端菜单按钮 */}
      <MobileMenuButton 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        ☰
      </MobileMenuButton>

      {/* 左侧导航栏 */}
      <Sidebar 
        $isOpen={isMobileMenuOpen}
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <AppTitle>
          <Logo>🤖</Logo>
          <TitleText>LSTM 可视化平台</TitleText>
          <Subtitle>深度学习神经网络可视化教学</Subtitle>
        </AppTitle>

        <NavigationMenu>
          {Object.entries(groupedModules).map(([category, moduleList]) => (
            <MenuSection key={category}>
              <SectionTitle>{categories[category]}</SectionTitle>
              {moduleList.map((module) => (
                <MenuItem
                  key={module.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <MenuButton
                    $active={activeModule === module.id}
                    onClick={() => {
                      setActiveModule(module.id);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    <MenuIcon>{module.icon}</MenuIcon>
                    <div>
                      <MenuLabel>{module.label}</MenuLabel>
                      <MenuDescription>{module.description}</MenuDescription>
                    </div>
                  </MenuButton>
                </MenuItem>
              ))}
            </MenuSection>
          ))}
        </NavigationMenu>
      </Sidebar>

      {/* 主内容区域 */}
      <MainContent>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeModule}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            style={{ height: '100%' }}
          >
            <ActiveComponent 
              onStartLearning={activeModule === 'home' ? setActiveModule : undefined}
              onNext={activeModule === 'concept' ? () => setActiveModule('deep-exploration') : undefined}
            />
          </motion.div>
        </AnimatePresence>
      </MainContent>

      {/* 移动端遮罩层 */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </AppContainer>
  );
}

export default App;