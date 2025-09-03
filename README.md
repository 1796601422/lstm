# LSTM 可视化教学平台

一个面向初中生的LSTM神经网络可视化教学平台，通过四个渐进式模块帮助学生理解LSTM的概念和工作原理。

## 项目结构

```
src/
├── components/          # 通用组件
├── modules/            # 四大教学模块
│   ├── ConceptIntro/   # 模块1: 概念引入
│   ├── Visualization/  # 模块2: 可视化
│   ├── Interactive/    # 模块3: 动态交互
│   └── Gamification/   # 模块4: 游戏化学习
├── styles/             # 全局样式
├── utils/              # 工具函数
└── App.js              # 主应用入口
```

## 模块介绍

### 模块1: 概念引入 (ConceptIntro)
- 使用动画和比喻解释LSTM基本概念
- 记忆门、遗忘门、输入门的生动比喻
- 适合初中生理解的语言和视觉效果

### 模块2: 可视化 (Visualization)
- LSTM网络结构的3D可视化
- 数据流向的动态展示
- 门控机制的可视化表现

### 模块3: 动态交互 (Interactive)
- 可调节的参数面板
- 实时观察参数变化对网络的影响
- 简单的数据输入和预测演示

### 模块4: 游戏化学习 (Gamification)
- 拖拽式门控搭建游戏
- 记忆挑战小游戏
- 学习进度跟踪和成就系统

## 技术栈

- React 18
- React Router 6 (路由管理)
- Styled Components (样式)
- Framer Motion (动画)
- Three.js + React Three Fiber (3D可视化)
- React Spring (交互动画)

## 启动项目

```bash
npm install
npm start
```

访问 http://localhost:3000 开始使用

