import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const NavContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0 20px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled(Link)`
  font-size: 24px;
  font-weight: bold;
  color: #667eea;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
  
  &:before {
    content: '🧠';
    font-size: 28px;
  }
`;

const NavMenu = styled.div`
  display: flex;
  gap: 30px;
  align-items: center;
`;

const NavItem = styled(Link)`
  text-decoration: none;
  color: ${props => props.$active ? '#667eea' : '#666'};
  font-weight: ${props => props.$active ? '600' : '500'};
  padding: 8px 16px;
  border-radius: 20px;
  transition: all 0.3s ease;
  position: relative;
  
  &:hover {
    color: #667eea;
    background: rgba(102, 126, 234, 0.1);
  }
`;

const ModuleIndicator = styled(motion.div)`
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(45deg, #667eea, #764ba2);
  border-radius: 2px;
`;

const modules = [
  { path: '/', name: '首页', icon: '🏠' },
  { path: '/concept', name: '概念引入', icon: '💡' },
  { path: '/visualization', name: '可视化', icon: '👁️' },
  { path: '/interactive', name: '动态交互', icon: '🎮' },
  { path: '/gamification', name: '游戏化学习', icon: '🎯' }
];

function Navigation() {
  const location = useLocation();
  
  return (
    <NavContainer>
      <Logo to="/">
        LSTM 可视化平台
      </Logo>
      
      <NavMenu>
        {modules.map((module, index) => (
          <NavItem
            key={module.path}
            to={module.path}
            $active={location.pathname === module.path}
          >
            <span style={{ marginRight: '8px' }}>{module.icon}</span>
            {module.name}
            {location.pathname === module.path && (
              <ModuleIndicator
                layoutId="activeModule"
                initial={false}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </NavItem>
        ))}
      </NavMenu>
    </NavContainer>
  );
}

export default Navigation;
