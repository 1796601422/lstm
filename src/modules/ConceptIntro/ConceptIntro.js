import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

// 导入门控机制图片
import forgetGateImg from '../../image/yiwang.png';
import inputGateImg from '../../image/shuru.png';
import outputGateImg from '../../image/shuchu.png';

// LSTM三大门控机制案例数据
const gateInteractionCases = [
  {
    id: 1,
    gate: "forget",
    title: "🗑️ 遗忘门体验",
    scenario: "小明在学习新单词时，需要决定忘记哪些不重要的信息",
    context: "今天学习了：苹果🍎、数学📚、快乐😊、垃圾🗑️",
    question: "如果要记住关于情感的词汇，遗忘门应该丢弃什么？",
    options: ["苹果🍎", "数学📚", "快乐😊", "垃圾🗑️"],
    correct: [0, 1, 3], // 应该丢弃的选项
    keep: [2], // 应该保留的选项
    explanation: "遗忘门帮助LSTM丢弃不相关信息（苹果、数学、垃圾），保留重要信息（快乐）来维持记忆容量"
  },
  {
    id: 2,
    gate: "input",
    title: "📥 输入门体验", 
    scenario: "LSTM需要决定接受哪些新信息到记忆中",
    context: "新输入信息：天气☀️、心情😊、任务📝、噪音🔊",
    question: "如果当前任务是情感分析，输入门应该重点接受什么？",
    options: ["天气☀️", "心情😊", "任务📝", "噪音🔊"],
    correct: [1, 2], // 应该接受的选项
    reject: [0, 3], // 应该拒绝的选项
    explanation: "输入门选择性接受相关信息（心情、任务），过滤无关信息（天气、噪音）来优化学习效果"
  },
  {
    id: 3,
    gate: "output",
    title: "📤 输出门体验",
    scenario: "基于当前记忆状态，决定输出哪些信息",
    context: "记忆中有：技能💪、经验📖、情感❤️、细节🔍",
    question: "如果要回答'你的优势是什么？'，输出门应该重点输出：",
    options: ["技能💪", "经验📖", "情感❤️", "细节🔍"],
    correct: [0, 1], // 应该输出的选项
    suppress: [2, 3], // 应该抑制的选项
    explanation: "输出门筛选记忆内容，输出相关信息（技能、经验），抑制不相关信息（情感、细节）"
  }
];

// 动画关键帧
const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.3); }
  50% { box-shadow: 0 0 30px rgba(102, 126, 234, 0.6); }
`;

// 样式组件
const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  padding: 2rem;
  font-family: 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, sans-serif;
  position: relative;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled(motion.div)`
  text-align: center;
  margin-bottom: 2rem;
`;

const Title = styled(motion.h1)`
  font-size: 2.5rem;
  font-weight: 700;
  color: white;
  margin-bottom: 0.5rem;
  text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.8);
  max-width: 600px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const TabContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
  gap: 0.5rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const Tab = styled(motion.button)`
  padding: 1rem 2rem;
  border: none;
  border-radius: 50px;
  background: ${props => props.$active 
    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
    : 'rgba(255, 255, 255, 0.1)'};
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  
  &:hover {
    background: ${props => props.$active 
      ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
      : 'rgba(255, 255, 255, 0.2)'};
    transform: translateY(-2px);
  }
  
  @media (max-width: 768px) {
    width: 200px;
    margin-bottom: 0.5rem;
  }
`;

const ContentArea = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 2rem;
  min-height: 400px;
  
  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`;

// 原理介绍样式
const IntroContent = styled.div`
  text-align: center;
`;

const IntroTitle = styled.h2`
  font-size: 2rem;
  color: white;
  margin-bottom: 1.5rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const IntroText = styled.p`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.8;
  max-width: 800px;
  margin: 0 auto;
`;

const HighlightBox = styled.div`
  background: rgba(102, 126, 234, 0.2);
  border: 1px solid rgba(102, 126, 234, 0.4);
  border-radius: 15px;
  padding: 1.5rem;
  margin: 2rem auto;
  max-width: 600px;
`;

const HighlightTitle = styled.h3`
  color: #667eea;
  margin-bottom: 1rem;
  font-size: 1.3rem;
`;

const HighlightText = styled.p`
  color: rgba(255, 255, 255, 0.95);
  line-height: 1.6;
  margin: 0;
`;

// 互动案例样式
const CaseContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const CaseCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-3px);
  }
`;

const CaseTitle = styled.h3`
  font-size: 1.2rem;
  color: white;
  margin-bottom: 1rem;
  text-align: center;
`;

const CaseContext = styled.p`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.5;
  margin-bottom: 1.5rem;
  text-align: center;
`;

const OptionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.8rem;
  margin-bottom: 1rem;
`;

const OptionButton = styled(motion.button)`
  padding: 0.8rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  background: ${props => {
    if (props.$isSelected && props.$isCorrect) return 'rgba(46, 204, 113, 0.3)';
    if (props.$isSelected && !props.$isCorrect) return 'rgba(231, 76, 60, 0.3)';
    if (props.$showAnswer && props.$isCorrect) return 'rgba(46, 204, 113, 0.2)';
    return 'rgba(255, 255, 255, 0.1)';
  }};
  border-color: ${props => {
    if (props.$isSelected && props.$isCorrect) return '#2ecc71';
    if (props.$isSelected && !props.$isCorrect) return '#e74c3c';
    if (props.$showAnswer && props.$isCorrect) return '#2ecc71';
    return 'rgba(255, 255, 255, 0.3)';
  }};
  color: white;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  z-index: 10;
  min-height: 48px;
  font-weight: 500;
  
  &:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.25);
    border-color: rgba(255, 255, 255, 0.6);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
  
  &:active:not(:disabled) {
    transform: translateY(0px);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  }
  
  &:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }
  
  &:focus {
    outline: 2px solid rgba(102, 126, 234, 0.6);
    outline-offset: 2px;
  }
`;

const Explanation = styled(motion.div)`
  background: rgba(102, 126, 234, 0.2);
  border: 1px solid rgba(102, 126, 234, 0.4);
  border-radius: 10px;
  padding: 1rem;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.95);
  text-align: center;
  line-height: 1.5;
  margin-top: 1rem;
`;

// 应用领域样式
const ApplicationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
`;

const ApplicationCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-3px);
  }
`;

const ApplicationIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`;

const ApplicationTitle = styled.h3`
  font-size: 1.2rem;
  color: white;
  margin-bottom: 0.8rem;
`;

const ApplicationDesc = styled.p`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.5;
`;

// 门控机制样式组件
const GateSection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  @media (min-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const GateCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  }
`;

const GateImage = styled.img`
  width: 100%;
  max-width: 200px;
  height: auto;
  margin: 1rem auto;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
`;

const GateTitle = styled.h3`
  font-size: 1.4rem;
  color: #667eea;
  margin: 1rem 0 0.8rem 0;
  font-weight: 600;
`;

const GateDescription = styled.p`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const GateFeatures = styled.ul`
  text-align: left;
  padding-left: 1rem;
  margin: 0;
`;

const GateFeature = styled.li`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.5;
  margin-bottom: 0.5rem;
`;

// 公式样式组件
const FormulaBox = styled.div`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(102, 126, 234, 0.5);
  border-radius: 10px;
  padding: 1rem;
  margin: 1rem 0;
  font-family: 'Courier New', monospace;
  text-align: center;
`;

const Formula = styled.div`
  color: #67eea5;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  letter-spacing: 1px;
`;

const FormulaDesc = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.85rem;
  font-style: italic;
`;

const NextButton = styled(motion.button)`
  background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%);
  border: none;
  border-radius: 50px;
  padding: 1rem 2rem;
  color: white;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  margin: 2rem auto;
  display: block;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(46, 204, 113, 0.4);
  }
`;

function ConceptIntro({ onNext }) {
  const [activeTab, setActiveTab] = useState('intro');
  const [caseStates, setCaseStates] = useState({});

  const tabs = [
    { id: 'intro', label: '💡 LSTM原理', icon: '💡' },
    { id: 'interactive', label: '🎮 互动案例', icon: '🎮' }
  ];



  // 文本探究实验数据
  const textExplorationExperiments = [
    {
      id: 1,
      title: "🔄 上下文依赖实验",
      description: "观察改变前面的词汇如何影响后续预测",
      baseText: "今天天气很好，我决定去",
      maskedPosition: 7, // 遮挡位置
      options: [
        { 
          prefix: "今天天气很好，我决定去", 
          predictions: ["公园", "海边", "山上", "图书馆"],
          context: "积极情绪 + 好天气"
        },
        { 
          prefix: "今天天气很糟，我决定去", 
          predictions: ["家里", "室内", "商场", "咖啡厅"],
          context: "消极情绪 + 坏天气"
        },
        { 
          prefix: "今天心情不错，我决定去", 
          predictions: ["朋友家", "聚会", "运动", "购物"],
          context: "心情导向"
        }
      ]
    },
    {
      id: 2,
      title: "🎯 长距离记忆实验",
      description: "测试LSTM对远距离信息的记忆能力",
      baseText: "小明是一个医生，他每天都很忙碌，今天下班后他想要",
      maskedPosition: 15,
      options: [
        {
          prefix: "小明是一个医生，他每天都很忙碌，今天下班后他想要",
          predictions: ["休息", "看书", "学习", "放松"],
          context: "职业：医生 → 相关活动"
        },
        {
          prefix: "小明是一个厨师，他每天都很忙碌，今天下班后他想要",
          predictions: ["做菜", "品尝", "创新", "研究"],
          context: "职业：厨师 → 相关活动"
        },
        {
          prefix: "小明是一个学生，他每天都很忙碌，今天下班后他想要",
          predictions: ["复习", "写作业", "预习", "休息"],
          context: "身份：学生 → 相关活动"
        }
      ]
    },
    {
      id: 3,
      title: "🔍 双向理解实验",
      description: "展示后续信息如何影响对前面空缺的理解",
      baseText: "他拿起____，开始认真地写作业",
      maskedPosition: 2,
      options: [
        {
          suffix: "开始认真地写作业",
          predictions: ["笔", "铅笔", "钢笔", "圆珠笔"],
          context: "写作业 → 书写工具"
        },
        {
          suffix: "开始认真地画画",
          predictions: ["画笔", "彩笔", "蜡笔", "马克笔"],
          context: "画画 → 绘画工具"
        },
        {
          suffix: "开始认真地计算",
          predictions: ["计算器", "尺子", "笔", "草纸"],
          context: "计算 → 计算工具"
        }
      ]
    }
  ];

  const handleOptionSelect = (caseId, optionIndex) => {
    console.log('Option selected:', caseId, optionIndex); // 调试信息
    const currentCase = gateInteractionCases.find(c => c.id === caseId);
    if (!currentCase) return;
    
    setCaseStates(prev => {
      const currentState = prev[caseId] || { selectedOptions: [] };
      const selectedOptions = currentState.selectedOptions || [];
      
      // 切换选项状态
      const newSelectedOptions = selectedOptions.includes(optionIndex)
        ? selectedOptions.filter(idx => idx !== optionIndex)
        : [...selectedOptions, optionIndex];
      
      return {
        ...prev,
        [caseId]: {
          selectedOptions: newSelectedOptions,
          showExplanation: false
        }
      };
    });
  };

  const checkAnswer = (caseId) => {
    const currentCase = gateInteractionCases.find(c => c.id === caseId);
    const currentState = caseStates[caseId];
    
    if (!currentCase || !currentState) return;
    
    const selectedOptions = currentState.selectedOptions || [];
    const correctOptions = currentCase.correct || [];
    
    // 检查答案是否正确
    const isCorrect = correctOptions.length === selectedOptions.length &&
      correctOptions.every(option => selectedOptions.includes(option));
    
    setCaseStates(prev => ({
      ...prev,
      [caseId]: {
        ...prev[caseId],
        showExplanation: true,
        isCorrect
      }
    }));
  };

  // 已移动到独立的DeepExploration模块
  const renderTextExplorationExperiments = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {textExplorationExperiments.map((experiment, expIndex) => {
          const expState = caseStates[`exp_${experiment.id}`] || { step: 'choose', selectedOption: null, userPrediction: '', showResult: false };
          
          return (
            <motion.div
              key={experiment.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: expIndex * 0.2 }}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '20px',
                padding: '2rem',
                position: 'relative'
              }}
            >
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ 
                  color: 'white', 
                  fontSize: '1.3rem', 
                  marginBottom: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  {experiment.title}
                  <div style={{
                    fontSize: '0.7rem',
                    background: expState.step === 'choose' ? 'rgba(255, 193, 7, 0.3)' : 
                               expState.step === 'predict' ? 'rgba(102, 126, 234, 0.3)' : 'rgba(46, 204, 113, 0.3)',
                    color: 'white',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '15px',
                    fontWeight: '600'
                  }}>
                    {expState.step === 'choose' ? '第1步：选择上下文' : 
                     expState.step === 'predict' ? '第2步：你的预测' : '第3步：LSTM结果'}
                  </div>
                </h3>
                <p style={{ 
                  color: 'rgba(255, 255, 255, 0.8)', 
                  fontSize: '0.9rem',
                  margin: 0
                }}>
                  {experiment.description}
                </p>
              </div>

              {/* 第一步：选择上下文 */}
              {expState.step === 'choose' && (
                <div>
                  <div style={{
                    fontSize: '1rem',
                    color: '#667eea',
                    marginBottom: '1rem',
                    fontWeight: '600'
                  }}>
                    🎯 请选择一个上下文场景：
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {experiment.options.map((option, optIndex) => (
                      <motion.div
                        key={optIndex}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        style={{
                          background: 'rgba(102, 126, 234, 0.1)',
                          border: '1px solid rgba(102, 126, 234, 0.3)',
                          borderRadius: '15px',
                          padding: '1.5rem',
                          cursor: 'pointer'
                        }}
                        onClick={() => {
                          setCaseStates(prev => ({
                            ...prev,
                            [`exp_${experiment.id}`]: { 
                              step: 'predict', 
                              selectedOption: optIndex,
                              userPrediction: '',
                              showResult: false
                            }
                          }));
                        }}
                      >
                        <div style={{ 
                          fontSize: '0.8rem', 
                          color: '#667eea',
                          fontWeight: '600',
                          marginBottom: '0.5rem'
                        }}>
                          {option.context}
                        </div>
                        <div style={{
                          fontSize: '1.1rem',
                          color: 'white',
                          lineHeight: '1.6',
                          fontFamily: 'monospace',
                          background: 'rgba(0, 0, 0, 0.3)',
                          padding: '1rem',
                          borderRadius: '8px'
                        }}>
                          {experiment.id === 3 
                            ? `他拿起 [____] ，${option.suffix}`
                            : `${option.prefix} [____]`
                          }
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* 第二步：用户预测 */}
              {expState.step === 'predict' && expState.selectedOption !== null && (
                <div>
                  <div style={{
                    fontSize: '1rem',
                    color: '#667eea',
                    marginBottom: '1rem',
                    fontWeight: '600'
                  }}>
                    🤔 现在轮到你预测了！
                  </div>
                  
                  <div style={{
                    background: 'rgba(102, 126, 234, 0.1)',
                    border: '1px solid rgba(102, 126, 234, 0.3)',
                    borderRadius: '15px',
                    padding: '1.5rem',
                    marginBottom: '1.5rem'
                  }}>
                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#667eea',
                      fontWeight: '600',
                      marginBottom: '0.5rem'
                    }}>
                      选择的场景：{experiment.options[expState.selectedOption].context}
                    </div>
                    <div style={{
                      fontSize: '1.1rem',
                      color: 'white',
                      lineHeight: '1.6',
                      fontFamily: 'monospace',
                      background: 'rgba(0, 0, 0, 0.3)',
                      padding: '1rem',
                      borderRadius: '8px',
                      marginBottom: '1rem'
                    }}>
                      {experiment.id === 3 
                        ? `他拿起 [____] ，${experiment.options[expState.selectedOption].suffix}`
                        : `${experiment.options[expState.selectedOption].prefix} [____]`
                      }
                    </div>
                  </div>

                  <div style={{
                    background: 'rgba(255, 193, 7, 0.1)',
                    border: '1px solid rgba(255, 193, 7, 0.3)',
                    borderRadius: '15px',
                    padding: '1.5rem',
                    marginBottom: '1.5rem'
                  }}>
                    <div style={{ 
                      fontSize: '0.9rem', 
                      color: 'rgba(255, 255, 255, 0.9)',
                      marginBottom: '1rem',
                      fontWeight: '600'
                    }}>
                      💭 你认为空缺处最可能是什么词？
                    </div>
                    <input
                      type="text"
                      placeholder="输入你的预测..."
                      value={expState.userPrediction}
                      onChange={(e) => {
                        setCaseStates(prev => ({
                          ...prev,
                          [`exp_${experiment.id}`]: {
                            ...prev[`exp_${experiment.id}`],
                            userPrediction: e.target.value
                          }
                        }));
                      }}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        fontSize: '1rem',
                        border: '2px solid rgba(255, 193, 7, 0.5)',
                        borderRadius: '10px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        outline: 'none',
                        marginBottom: '1rem'
                      }}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && expState.userPrediction.trim()) {
                          setCaseStates(prev => ({
                            ...prev,
                            [`exp_${experiment.id}`]: {
                              ...prev[`exp_${experiment.id}`],
                              step: 'result',
                              showResult: true
                            }
                          }));
                        }
                      }}
                    />
                    <motion.button
                      onClick={() => {
                        if (expState.userPrediction.trim()) {
                          setCaseStates(prev => ({
                            ...prev,
                            [`exp_${experiment.id}`]: {
                              ...prev[`exp_${experiment.id}`],
                              step: 'result',
                              showResult: true
                            }
                          }));
                        }
                      }}
                      disabled={!expState.userPrediction.trim()}
                      style={{
                        padding: '12px 24px',
                        background: expState.userPrediction.trim() 
                          ? 'linear-gradient(45deg, #667eea, #764ba2)'
                          : 'rgba(255, 255, 255, 0.2)',
                        border: '2px solid rgba(255, 255, 255, 0.4)',
                        borderRadius: '25px',
                        color: 'white',
                        fontSize: '14px',
                        cursor: expState.userPrediction.trim() ? 'pointer' : 'not-allowed',
                        fontWeight: '600',
                        opacity: expState.userPrediction.trim() ? 1 : 0.6
                      }}
                      whileHover={expState.userPrediction.trim() ? { scale: 1.05 } : {}}
                      whileTap={expState.userPrediction.trim() ? { scale: 0.95 } : {}}
                    >
                      🚀 查看LSTM预测
                    </motion.button>
                  </div>
                </div>
              )}

              {/* 第三步：对比结果 */}
              {expState.step === 'result' && expState.selectedOption !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div style={{
                    fontSize: '1rem',
                    color: '#2ecc71',
                    marginBottom: '1.5rem',
                    fontWeight: '600',
                    textAlign: 'center'
                  }}>
                    🎉 预测对比结果
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    {/* 用户预测 */}
                    <div style={{
                      background: 'rgba(102, 126, 234, 0.2)',
                      border: '2px solid rgba(102, 126, 234, 0.4)',
                      borderRadius: '15px',
                      padding: '1.5rem',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '0.9rem', color: '#667eea', marginBottom: '0.5rem', fontWeight: '600' }}>
                        👤 你的预测
                      </div>
                      <div style={{ 
                        fontSize: '1.2rem', 
                        color: 'white', 
                        fontWeight: '700',
                        background: 'rgba(102, 126, 234, 0.3)',
                        padding: '0.8rem',
                        borderRadius: '10px'
                      }}>
                        {expState.userPrediction}
                      </div>
                    </div>

                    {/* LSTM预测 */}
                    <div style={{
                      background: 'rgba(46, 204, 113, 0.2)',
                      border: '2px solid rgba(46, 204, 113, 0.4)',
                      borderRadius: '15px',
                      padding: '1.5rem',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '0.9rem', color: '#2ecc71', marginBottom: '0.5rem', fontWeight: '600' }}>
                        🤖 LSTM预测
                      </div>
                      <div style={{ 
                        fontSize: '1.2rem', 
                        color: 'white', 
                        fontWeight: '700',
                        background: 'rgba(46, 204, 113, 0.3)',
                        padding: '0.8rem',
                        borderRadius: '10px'
                      }}>
                        {experiment.options[expState.selectedOption].predictions[0]}
                      </div>
                    </div>
                  </div>

                  {/* 完整的LSTM预测列表 */}
                  <div style={{
                    background: 'rgba(46, 204, 113, 0.1)',
                    border: '1px solid rgba(46, 204, 113, 0.3)',
                    borderRadius: '15px',
                    padding: '1.5rem',
                    marginBottom: '1.5rem'
                  }}>
                    <div style={{ 
                      fontSize: '0.9rem', 
                      color: '#2ecc71',
                      marginBottom: '1rem',
                      fontWeight: '600'
                    }}>
                      🧠 LSTM完整预测排序（按概率从高到低）：
                    </div>
                    <div style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                      gap: '0.8rem'
                    }}>
                      {experiment.options[expState.selectedOption].predictions.map((prediction, predIndex) => (
                        <motion.div
                          key={predIndex}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: predIndex * 0.1 }}
                          style={{
                            background: `linear-gradient(45deg, 
                              rgba(46, 204, 113, ${0.8 - predIndex * 0.15}), 
                              rgba(46, 204, 113, ${0.6 - predIndex * 0.1}))`,
                            color: 'white',
                            padding: '0.8rem',
                            borderRadius: '8px',
                            textAlign: 'center',
                            fontWeight: '600',
                            fontSize: '0.9rem',
                            border: predIndex === 0 ? '2px solid #2ecc71' : '1px solid rgba(46, 204, 113, 0.3)',
                            position: 'relative'
                          }}
                        >
                          {prediction}
                          <div style={{ fontSize: '0.7rem', marginTop: '0.2rem' }}>
                            {predIndex === 0 ? '最可能' : `第${predIndex + 1}位`}
                          </div>
                          {prediction.toLowerCase() === expState.userPrediction.toLowerCase() && (
                            <div style={{
                              position: 'absolute',
                              top: '-8px',
                              right: '-8px',
                              background: '#667eea',
                              color: 'white',
                              borderRadius: '50%',
                              width: '20px',
                              height: '20px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '12px'
                            }}>
                              ✓
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* 重新开始按钮 */}
                  <div style={{ textAlign: 'center' }}>
                    <motion.button
                      onClick={() => {
                        setCaseStates(prev => ({
                          ...prev,
                          [`exp_${experiment.id}`]: { 
                            step: 'choose', 
                            selectedOption: null, 
                            userPrediction: '', 
                            showResult: false 
                          }
                        }));
                      }}
                      style={{
                        padding: '10px 20px',
                        background: 'rgba(255, 255, 255, 0.2)',
                        border: '1px solid rgba(255, 255, 255, 0.4)',
                        borderRadius: '20px',
                        color: 'white',
                        fontSize: '12px',
                        cursor: 'pointer',
                        fontWeight: '600'
                      }}
                      whileHover={{ scale: 1.05, background: 'rgba(255, 255, 255, 0.3)' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      🔄 重新体验
                    </motion.button>
                  </div>
                </motion.div>
              )}

              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                background: 'rgba(255, 193, 7, 0.1)',
                border: '1px solid rgba(255, 193, 7, 0.3)',
                borderRadius: '10px',
                fontSize: '0.85rem',
                color: 'rgba(255, 255, 255, 0.9)',
                lineHeight: '1.5'
              }}>
                💡 <strong>观察要点：</strong> 
                {experiment.id === 1 && "注意不同的前置词汇如何完全改变后续的预测结果"}
                {experiment.id === 2 && "观察句子开头的职业信息如何影响遥远位置的预测"}
                {experiment.id === 3 && "看看后面的动作词汇如何帮助确定前面的工具选择"}
              </div>
            </motion.div>
          );
        })}
      </div>
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'intro':
        return (
          <IntroContent>
            <IntroTitle>💡 什么是LSTM？</IntroTitle>
            <IntroText>
              LSTM（长短期记忆网络）是一种特殊的循环神经网络，能够有效解决RNN中的"梯度消失"和"梯度爆炸"问题。
              它通过独特的门控机制，能够选择性地记住重要信息，忘记无关信息，就像人类大脑一样具有选择性记忆的能力。
            </IntroText>
            
            <HighlightBox>
              <HighlightTitle>🔑 三大门控机制</HighlightTitle>
              <HighlightText>
                LSTM通过三个门来控制信息的流动：遗忘门、输入门和输出门。<br/>
                每个门都有特定的功能，协同工作来实现长期记忆的保持和短期信息的处理。
              </HighlightText>
            </HighlightBox>

            <GateSection>
              <GateCard
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                whileHover={{ scale: 1.02 }}
              >
                <GateImage src={forgetGateImg} alt="遗忘门机制" />
                <GateTitle>🗑️ 遗忘门 (Forget Gate)</GateTitle>
                <GateDescription>
                  遗忘门决定从细胞状态中丢弃哪些信息，是LSTM选择性遗忘的核心机制。
                </GateDescription>
                <FormulaBox>
                  <Formula>f_t = σ(W_f · [h_t-1, x_t] + b_f)</Formula>
                  <FormulaDesc>σ为sigmoid函数，输出0-1之间的值</FormulaDesc>
                </FormulaBox>
                <GateFeatures>
                  <GateFeature>• 评估历史信息的重要性</GateFeature>
                  <GateFeature>• 决定丢弃哪些过时信息</GateFeature>
                  <GateFeature>• 防止信息过载</GateFeature>
                  <GateFeature>• 保持模型的记忆容量</GateFeature>
                </GateFeatures>
              </GateCard>

              <GateCard
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
              >
                <GateImage src={inputGateImg} alt="输入门机制" />
                <GateTitle>🚪 输入门 (Input Gate)</GateTitle>
                <GateDescription>
                  输入门决定哪些新信息应该被存储到细胞状态中，是LSTM学习新知识的关键机制。
                </GateDescription>
                <FormulaBox>
                  <Formula>i_t = σ(W_i · [h_t-1, x_t] + b_i)</Formula>
                  <FormulaDesc>控制新信息的写入强度</FormulaDesc>
                </FormulaBox>
                <GateFeatures>
                  <GateFeature>• 评估当前输入的重要性</GateFeature>
                  <GateFeature>• 决定更新哪部分细胞状态</GateFeature>
                  <GateFeature>• 控制新信息的写入量</GateFeature>
                  <GateFeature>• 防止无关信息的干扰</GateFeature>
                </GateFeatures>
              </GateCard>

              <GateCard
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.02 }}
              >
                <GateImage src={outputGateImg} alt="输出门机制" />
                <GateTitle>🔄 输出门 (Output Gate)</GateTitle>
                <GateDescription>
                  输出门控制细胞状态中的哪些信息应该被输出，决定当前时刻的最终输出结果。
                </GateDescription>
                <FormulaBox>
                  <Formula>o_t = σ(W_o · [h_t-1, x_t] + b_o)</Formula>
                  <FormulaDesc>决定输出哪些细胞状态信息</FormulaDesc>
                </FormulaBox>
                <GateFeatures>
                  <GateFeature>• 筛选细胞状态中的信息</GateFeature>
                  <GateFeature>• 决定输出的内容和强度</GateFeature>
                  <GateFeature>• 平衡长期记忆和当前需求</GateFeature>
                  <GateFeature>• 生成最终的隐藏状态</GateFeature>
                </GateFeatures>
              </GateCard>
            </GateSection>


          </IntroContent>
        );

      case 'interactive':
        return (
          <div>
            <IntroTitle>🎮 互动填词案例</IntroTitle>
            <IntroText style={{ marginBottom: '2rem' }}>
              通过以下案例，体验LSTM如何理解上下文并做出预测
            </IntroText>
            <div style={{
              background: 'rgba(102, 126, 234, 0.2)',
              border: '1px solid rgba(102, 126, 234, 0.4)',
              borderRadius: '15px',
              padding: '1rem',
              marginBottom: '2rem',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>💡 操作提示</div>
              <div style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '0.9rem' }}>
                体验LSTM三大门控机制！选择多个选项后点击"检查答案"按钮
              </div>
            </div>
            <CaseContainer>
              {gateInteractionCases.map(caseItem => {
                const caseState = caseStates[caseItem.id] || {};
                const selectedOptions = caseState.selectedOptions || [];
                return (
                  <CaseCard key={caseItem.id}>
                    <CaseTitle>{caseItem.title}</CaseTitle>
                    <div style={{ 
                      fontSize: '0.9rem', 
                      color: 'rgba(255, 255, 255, 0.8)', 
                      marginBottom: '1rem',
                      fontStyle: 'italic'
                    }}>
                      {caseItem.scenario}
                    </div>
                    <CaseContext>{caseItem.context}</CaseContext>
                    <div style={{ 
                      fontSize: '1rem', 
                      color: 'rgba(255, 255, 255, 0.95)', 
                      marginBottom: '1.5rem',
                      fontWeight: '600'
                    }}>
                      {caseItem.question}
                    </div>
                    
                    <OptionsGrid>
                      {caseItem.options.map((option, index) => {
                        const isSelected = selectedOptions.includes(index);
                        const isCorrect = caseItem.correct.includes(index);
                        const showResult = caseState.showExplanation;
                        
                        return (
                          <OptionButton
                            key={index}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleOptionSelect(caseItem.id, index);
                            }}
                            $isSelected={isSelected}
                            $isCorrect={isCorrect}
                            $showAnswer={showResult}
                            whileHover={{ 
                              scale: 1.03,
                              y: -2,
                              transition: { duration: 0.2 }
                            }}
                            whileTap={{ 
                              scale: 0.97,
                              y: 0,
                              transition: { duration: 0.1 }
                            }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            style={{
                              background: isSelected 
                                ? (showResult 
                                  ? (isCorrect ? 'rgba(46, 204, 113, 0.3)' : 'rgba(231, 76, 60, 0.3)')
                                  : 'rgba(102, 126, 234, 0.3)')
                                : 'rgba(255, 255, 255, 0.1)',
                              borderColor: isSelected 
                                ? (showResult 
                                  ? (isCorrect ? '#2ecc71' : '#e74c3c')
                                  : '#667eea')
                                : 'rgba(255, 255, 255, 0.3)'
                            }}
                          >
                            {option}
                          </OptionButton>
                        );
                      })}
                    </OptionsGrid>

                    <div style={{ textAlign: 'center', margin: '1.5rem 0' }}>
                      <motion.button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          checkAnswer(caseItem.id);
                        }}
                        disabled={selectedOptions.length === 0 || caseState.showExplanation}
                        style={{
                          padding: '12px 24px',
                          background: selectedOptions.length > 0 && !caseState.showExplanation
                            ? 'linear-gradient(45deg, #667eea, #764ba2)'
                            : 'rgba(255, 255, 255, 0.2)',
                          border: '2px solid rgba(255, 255, 255, 0.4)',
                          borderRadius: '25px',
                          color: 'white',
                          fontSize: '14px',
                          cursor: selectedOptions.length > 0 && !caseState.showExplanation ? 'pointer' : 'not-allowed',
                          fontWeight: '600',
                          opacity: selectedOptions.length > 0 && !caseState.showExplanation ? 1 : 0.6
                        }}
                        whileHover={selectedOptions.length > 0 && !caseState.showExplanation ? { scale: 1.05 } : {}}
                        whileTap={selectedOptions.length > 0 && !caseState.showExplanation ? { scale: 0.95 } : {}}
                      >
                        ✅ 检查答案
                      </motion.button>
                    </div>

                    <AnimatePresence>
                      {caseState.showExplanation && (
                        <Explanation
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.4 }}
                        >
                          <div style={{ marginBottom: '15px', textAlign: 'center' }}>
                            <div style={{ 
                              fontSize: '1.2rem', 
                              marginBottom: '10px',
                              color: caseState.isCorrect ? '#2ecc71' : '#e74c3c'
                            }}>
                              {caseState.isCorrect ? '🎉 完全正确！' : '❌ 部分错误'}
                            </div>
                            <div>{caseItem.explanation}</div>
                          </div>
                          <motion.button
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setCaseStates(prev => ({
                                ...prev,
                                [caseItem.id]: { selectedOptions: [], showExplanation: false }
                              }));
                            }}
                            style={{
                              padding: '8px 16px',
                              background: 'rgba(255, 255, 255, 0.2)',
                              border: '1px solid rgba(255, 255, 255, 0.4)',
                              borderRadius: '20px',
                              color: 'white',
                              fontSize: '12px',
                              cursor: 'pointer',
                              fontWeight: '600'
                            }}
                            whileHover={{ scale: 1.05, background: 'rgba(255, 255, 255, 0.3)' }}
                            whileTap={{ scale: 0.95 }}
                          >
                            🔄 重新尝试
                          </motion.button>
                        </Explanation>
                      )}
                    </AnimatePresence>
                  </CaseCard>
                );
              })}
            </CaseContainer>
          </div>
        );



      default:
        return null;
    }
  };

  return (
    <Container>
      <Header>
        <Title
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          🧠 LSTM 概念引入
        </Title>
        <Subtitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          通过多个维度深入了解LSTM的核心概念
        </Subtitle>
      </Header>

      <TabContainer>
        {tabs.map(tab => (
          <Tab
            key={tab.id}
            $active={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tab.label}
          </Tab>
        ))}
      </TabContainer>

      <ContentArea
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {renderTabContent()}
      </ContentArea>

      <NextButton
        onClick={() => {
          if (activeTab === 'intro') {
            setActiveTab('interactive');
          } else if (onNext) {
            onNext();
          }
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
                {activeTab === 'intro' ? '体验互动案例 🎮' : '进入下一阶段 🎉'}
      </NextButton>
    </Container>
  );
}

export default ConceptIntro;