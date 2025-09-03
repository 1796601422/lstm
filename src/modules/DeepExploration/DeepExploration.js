import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

// 与其他模块保持一致的样式
const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  padding: 2rem;
  position: relative;
  overflow: hidden;
  font-family: 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, sans-serif;
  
  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  position: relative;
  z-index: 2;
`;

const Title = styled(motion.h1)`
  font-size: 2.5rem;
  font-weight: 700;
  color: white;
  margin-bottom: 1rem;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
`;

const Subtitle = styled(motion.p)`
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
  margin-bottom: 1rem;
`;

// 标签页导航样式
const TabContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
  gap: 1rem;
  flex-wrap: wrap;
`;

const TabButton = styled(motion.button)`
  padding: 12px 24px;
  border: none;
  border-radius: 50px;
  background: ${props => props.$active 
    ? 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' 
    : 'rgba(255, 255, 255, 0.1)'};
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  
  &:hover {
    background: ${props => props.$active 
      ? 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' 
      : 'rgba(255, 255, 255, 0.2)'};
    transform: translateY(-2px);
  }
`;

// 内容区域样式
const ContentArea = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  margin: 0 auto;
  max-width: 1000px;
  min-height: 500px;
  backdrop-filter: blur(10px);
  position: relative;
  z-index: 2;
`;

const DeepExploration = () => {
  const [activeTab, setActiveTab] = useState('context');
  const [caseStates, setCaseStates] = useState({});

  // 标签页配置
  const tabs = [
    { id: 'context', label: '🎯 上下文依赖', icon: '🎯' },
    { id: 'memory', label: '🔗 长距离记忆', icon: '🔗' },
    { id: 'bidirectional', label: '🔄 双向理解', icon: '🔄' }
  ];

  // 按标签页组织的实验数据
  const experimentsByTab = {
    context: {
      title: "🎯 上下文依赖实验",
      description: "观察复杂语境如何影响LSTM对关键词汇的预测判断",
      principle: "LSTM能够理解复杂的语言环境，同一个词在不同上下文中会有完全不同的含义和预测结果。",
      options: [
        {
          context: "金融危机语境",
          prefix: "由于市场波动剧烈，投资者情绪恐慌，银行开始收紧信贷政策，许多企业面临资金链断裂的风险，此时最需要的是",
          userOptions: ["流动性", "勇气", "时间", "运气", "朋友", "耐心"],
          predictions: ["流动性", "资金", "救助", "信心", "监管"]
        },
        {
          context: "AI研发语境",
          prefix: "在深度学习模型训练过程中，当出现梯度消失问题时，研究人员通常会调整网络架构，增加跳跃连接，或者采用更先进的",
          userOptions: ["优化器", "数据", "电脑", "想法", "方法", "策略"],
          predictions: ["优化器", "激活函数", "初始化方法", "正则化", "学习率"]
        },
        {
          context: "医学诊断语境",
          prefix: "患者出现持续性胸痛，伴有呼吸困难和心率不齐，心电图显示ST段抬高，血液检查显示肌钙蛋白升高，临床诊断为急性",
          userOptions: ["心梗", "感冒", "头痛", "失眠", "焦虑", "疲劳"],
          predictions: ["心肌梗死", "冠脉综合征", "心律失常", "心衰", "心包炎"]
        }
      ]
    },
    memory: {
      title: "🔗 长距离记忆实验", 
      description: "测试LSTM如何跨越长距离文本保持关键信息记忆",
      principle: "LSTM的门控机制让它能够选择性保留重要信息，即使在处理很长的文本序列时，开头的关键信息仍能影响后续的预测判断。",
      options: [
        {
          context: "学术研究记忆",
          prefix: "张教授在清华大学计算机系专门研究量子计算和密码学，发表了多篇顶级论文。经过十年深入研究，在面对复杂的算法优化问题时，他通常会选择",
          userOptions: ["量子算法", "传统方法", "休息", "娱乐", "购物", "旅游"],
          predictions: ["量子算法", "密码学方法", "数学建模", "理论分析", "实验验证"]
        },
        {
          context: "临床经验记忆",
          prefix: "李医生是协和医院心外科的主任医师，从医30年专攻先天性心脏病手术，成功完成了上千例复杂手术。当遇到罕见的心脏畸形病例时，她会优先考虑",
          userOptions: ["微创手术", "保守治疗", "转院", "放弃", "观察", "等待"],
          predictions: ["微创手术", "个体化方案", "多学科会诊", "创新术式", "风险评估"]
        },
        {
          context: "创业经历记忆",
          prefix: "王总曾在硅谷创立了三家AI公司，两家成功上市，一家被谷歌收购，在人工智能领域有着深厚的技术背景和商业嗅觉。在选择新项目投资时，他最关注的是",
          userOptions: ["技术壁垒", "团队背景", "市场规模", "娱乐价值", "个人喜好", "随机选择"],
          predictions: ["技术壁垒", "团队背景", "商业模式", "市场时机", "竞争优势"]
        }
      ]
    },
    bidirectional: {
      title: "🔄 双向理解实验",
      description: "展示LSTM如何利用后续上下文推断被遮挡的复杂概念",
      principle: "双向LSTM能够同时利用前文和后文信息，通过语义一致性和逻辑关联来准确推断被遮挡的关键词汇，这在自然语言理解中极其重要。",
      options: [
        {
          context: "科学发现推理",
          suffix: "的相对论彻底改变了人类对时空的认知，E=mc²这个公式揭示了质量和能量的等价关系，为后来的核物理发展奠定了理论基础",
          userOptions: ["爱因斯坦", "牛顿", "达尔文", "伽利略", "亚里士多德", "开普勒"],
          predictions: ["爱因斯坦", "Einstein", "阿尔伯特", "物理学家", "科学家"]
        },
        {
          context: "历史事件推理",
          suffix: "的《蒙娜丽莎》被誉为世界上最著名的油画作品，其神秘的微笑和精湛的艺术技法体现了文艺复兴时期的艺术巅峰水平",
          userOptions: ["达芬奇", "毕加索", "梵高", "莫奈", "拉斐尔", "米开朗琪罗"],
          predictions: ["达芬奇", "列奥纳多", "Leonardo", "大师", "画家"]
        },
        {
          context: "技术创新推理",
          suffix: "创立的特斯拉公司不仅推动了电动汽车的普及，还在太空探索、脑机接口、超级高铁等多个前沿科技领域都有革命性的突破和创新",
          userOptions: ["马斯克", "乔布斯", "盖茨", "扎克伯格", "贝索斯", "库克"],
          predictions: ["马斯克", "埃隆", "Elon", "创业家", "企业家"]
        }
      ]
    }
  };

  const renderSingleExperiment = (tabId) => {
    const experiment = experimentsByTab[tabId];
    if (!experiment) return null;

    const expState = caseStates[`exp_${tabId}`] || { step: 'choose', selectedOption: null, userPrediction: '', showResult: false };

    return (
      <div>
        {/* 实验介绍 */}
        <div style={{
          background: 'rgba(100, 181, 246, 0.2)',
          border: '1px solid rgba(100, 181, 246, 0.4)',
          borderRadius: '15px',
          padding: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#64b5f6', fontWeight: '600' }}>
            {experiment.title}
          </div>
          <div style={{ color: 'rgba(255, 255, 255, 0.9)', lineHeight: '1.6', marginBottom: '1rem' }}>
            {experiment.description}
          </div>
          <div style={{ 
            fontSize: '0.9rem', 
            color: 'rgba(255, 255, 255, 0.8)', 
            fontStyle: 'italic',
            background: 'rgba(255, 255, 255, 0.1)',
            padding: '0.8rem',
            borderRadius: '8px'
          }}>
            💡 <strong>原理：</strong>{experiment.principle}
          </div>
        </div>

        {/* 实验内容 */}
        <motion.div
          key={tabId}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '20px',
            padding: '2rem',
            position: 'relative'
          }}
        >
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{
              fontSize: '0.7rem',
              background: expState.step === 'choose' ? 'rgba(255, 193, 7, 0.3)' : 
                         expState.step === 'predict' ? 'rgba(100, 181, 246, 0.3)' : 'rgba(46, 204, 113, 0.3)',
              color: 'white',
              padding: '0.3rem 0.8rem',
              borderRadius: '15px',
              fontWeight: '600',
              display: 'inline-block',
              marginBottom: '1rem'
            }}>
              {expState.step === 'choose' ? '第1步：选择上下文' : 
               expState.step === 'predict' ? '第2步：你的预测' : '第3步：LSTM结果'}
            </div>
          </div>

          {/* 第一步：选择上下文 */}
          {expState.step === 'choose' && (
            <div>
              <div style={{
                fontSize: '1rem',
                color: '#64b5f6',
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
                      background: 'rgba(100, 181, 246, 0.1)',
                      border: '1px solid rgba(100, 181, 246, 0.3)',
                      borderRadius: '15px',
                      padding: '1.5rem',
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      setCaseStates(prev => ({
                        ...prev,
                        [`exp_${tabId}`]: { 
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
                      color: '#64b5f6',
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
                      {tabId === 'bidirectional' 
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
                color: '#64b5f6',
                marginBottom: '1rem',
                fontWeight: '600'
              }}>
                🤔 现在轮到你预测了！
              </div>
              
              <div style={{
                background: 'rgba(100, 181, 246, 0.1)',
                border: '1px solid rgba(100, 181, 246, 0.3)',
                borderRadius: '15px',
                padding: '1.5rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{ 
                  fontSize: '0.8rem', 
                  color: '#64b5f6',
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
                  {tabId === 'bidirectional' 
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
                
                {/* 选项按钮 */}
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', 
                  gap: '0.8rem',
                  marginBottom: '1.5rem'
                }}>
                  {experiment.options[expState.selectedOption].userOptions.map((option, index) => (
                    <motion.button
                      key={index}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setCaseStates(prev => ({
                          ...prev,
                          [`exp_${tabId}`]: {
                            ...prev[`exp_${tabId}`],
                            userPrediction: option
                          }
                        }));
                      }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        padding: '12px 16px',
                        background: expState.userPrediction === option
                          ? 'linear-gradient(45deg, #1e3c72, #2a5298)'
                          : 'rgba(255, 255, 255, 0.1)',
                        border: expState.userPrediction === option
                          ? '2px solid #64b5f6'
                          : '2px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: '12px',
                        color: 'white',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        minHeight: '50px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center'
                      }}
                    >
                      {option}
                    </motion.button>
                  ))}
                </div>

                <motion.button
                  onClick={() => {
                    if (expState.userPrediction.trim()) {
                      setCaseStates(prev => ({
                        ...prev,
                        [`exp_${tabId}`]: {
                          ...prev[`exp_${tabId}`],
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
                      ? 'linear-gradient(45deg, #1e3c72, #2a5298)'
                      : 'rgba(255, 255, 255, 0.2)',
                    border: '2px solid rgba(255, 255, 255, 0.4)',
                    borderRadius: '25px',
                    color: 'white',
                    fontSize: '14px',
                    cursor: expState.userPrediction.trim() ? 'pointer' : 'not-allowed',
                    fontWeight: '600',
                    opacity: expState.userPrediction.trim() ? 1 : 0.6,
                    width: '100%'
                  }}
                  whileHover={expState.userPrediction.trim() ? { scale: 1.02 } : {}}
                  whileTap={expState.userPrediction.trim() ? { scale: 0.98 } : {}}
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
                  background: 'rgba(100, 181, 246, 0.2)',
                  border: '2px solid rgba(100, 181, 246, 0.4)',
                  borderRadius: '15px',
                  padding: '1.5rem',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '0.9rem', color: '#64b5f6', marginBottom: '0.5rem', fontWeight: '600' }}>
                    👤 你的预测
                  </div>
                  <div style={{ 
                    fontSize: '1.2rem', 
                    color: 'white', 
                    fontWeight: '700',
                    background: 'rgba(100, 181, 246, 0.3)',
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
                          background: '#64b5f6',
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
                      [`exp_${tabId}`]: { 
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
        </motion.div>
      </div>
    );
  };

  return (
    <Container>
      <Header>
        <Title
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          🔍 LSTM深层探究
        </Title>
        <Subtitle
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          通过文本遮挡实验，深入理解LSTM的序列记忆和上下文理解机制
        </Subtitle>
      </Header>

      {/* 标签页导航 */}
      <TabContainer>
        {tabs.map((tab, index) => (
          <TabButton
            key={tab.id}
            $active={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {tab.label}
          </TabButton>
        ))}
      </TabContainer>

      {/* 内容区域 */}
      <ContentArea
        key={activeTab}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.4 }}
      >
        {renderSingleExperiment(activeTab)}
      </ContentArea>
    </Container>
  );
};

export default DeepExploration;