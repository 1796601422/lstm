import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const StockContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
`;

const TopSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const ChartSection = styled(motion.div)`
  background: rgba(255, 255, 255, 0.08);
  border-radius: 15px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  margin-top: 2rem;
`;

const Section = styled(motion.div)`
  background: rgba(255, 255, 255, 0.08);
  border-radius: 15px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
`;

const SectionTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(45deg, #ffffff, #a8edea);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const DataTable = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 10px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  overflow-x: auto;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
  
  th, td {
    padding: 0.5rem;
    text-align: right;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  th {
    background: rgba(255, 255, 255, 0.1);
    font-weight: 600;
    color: #a8edea;
  }
  
  td {
    color: rgba(255, 255, 255, 0.9);
  }
`;

const PredictionCard = styled(motion.div)`
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%);
  border: 1px solid rgba(102, 126, 234, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  margin-bottom: 1rem;
`;

const PredictionValue = styled.div`
  font-size: 2rem;
  font-weight: 900;
  background: linear-gradient(45deg, #ffffff, #a8edea);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
`;

const PredictionLabel = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
`;

const ActionButton = styled(motion.button)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 25px;
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin: 0.5rem;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 35px rgba(102, 126, 234, 0.4);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const InfoBox = styled.div`
  background: rgba(168, 237, 234, 0.1);
  border: 1px solid rgba(168, 237, 234, 0.3);
  border-radius: 10px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  
  h4 {
    color: #a8edea;
    margin-bottom: 0.5rem;
    font-size: 1rem;
  }
  
  p {
    color: rgba(255, 255, 255, 0.8);
    font-size: 0.9rem;
    line-height: 1.5;
    margin: 0;
  }
`;

const LoadingIndicator = styled(motion.div)`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  color: rgba(255, 255, 255, 0.7);
`;

const StyledSelect = styled.select`
  background: rgba(255, 255, 255, 0.15);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  padding: 0.8rem 1rem;
  font-size: 1rem;
  backdrop-filter: blur(10px);
  cursor: pointer;
  outline: none;
  transition: all 0.3s ease;
  width: 100%;
  
  &:focus {
    background: rgba(255, 255, 255, 0.25);
    border-color: rgba(255, 255, 255, 0.5);
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.2);
  }
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
  
  option {
    background: rgba(30, 60, 114, 0.95);
    color: white;
    padding: 0.5rem;
  }
`;

const ChartCanvas = styled.canvas`
  width: 100%;
  height: 300px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 1rem;
`;

const ProcessSteps = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const ProcessStep = styled(motion.div)`
  background: ${props => props.$active ? 'rgba(102, 126, 234, 0.2)' : 'rgba(0, 0, 0, 0.2)'};
  border: 1px solid ${props => props.$active ? 'rgba(102, 126, 234, 0.5)' : 'rgba(255, 255, 255, 0.1)'};
  border-radius: 10px;
  padding: 1rem;
  text-align: center;
  transition: all 0.3s ease;
  
  .step-number {
    background: ${props => props.$active ? '#667eea' : 'rgba(255, 255, 255, 0.2)'};
    color: white;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 0.5rem;
    font-weight: bold;
  }
  
  .step-title {
    font-size: 0.9rem;
    font-weight: 600;
    color: ${props => props.$active ? '#a8edea' : 'rgba(255, 255, 255, 0.8)'};
    margin-bottom: 0.3rem;
  }
  
  .step-desc {
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.6);
  }
`;

const AnimationControls = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
`;

const AnimationButton = styled(motion.button)`
  background: rgba(102, 126, 234, 0.2);
  border: 1px solid rgba(102, 126, 234, 0.5);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(102, 126, 234, 0.3);
    border-color: rgba(102, 126, 234, 0.7);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

// 添加pulse动画
const pulseAnimation = `
  @keyframes pulse {
    0% { opacity: 1; }
    50% { opacity: 0.5; }
    100% { opacity: 1; }
  }
`;

// 将动画添加到document的head中
if (typeof document !== 'undefined' && !document.getElementById('pulse-animation')) {
  const style = document.createElement('style');
  style.id = 'pulse-animation';
  style.textContent = pulseAnimation;
  document.head.appendChild(style);
}

function StockPrediction() {
  const [stockData, setStockData] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedStock, setSelectedStock] = useState('AAPL');
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationProgress, setAnimationProgress] = useState(0);
  const [showingDataPoints, setShowingDataPoints] = useState(0);
  const chartRef = React.useRef(null);
  const animationRef = React.useRef(null);

  // 模拟股票数据
  const generateStockData = (symbol) => {
    const data = [];
    let basePrice = symbol === 'AAPL' ? 150 : symbol === 'TSLA' ? 200 : 100;
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      const randomChange = (Math.random() - 0.5) * 10;
      const open = basePrice + randomChange;
      const close = open + (Math.random() - 0.5) * 5;
      const volume = Math.floor(Math.random() * 1000000) + 500000;
      
      data.push({
        date: date.toLocaleDateString(),
        open: open.toFixed(2),
        close: close.toFixed(2),
        volume: volume.toLocaleString()
      });
      
      basePrice = close;
    }
    
    return data;
  };

  useEffect(() => {
    setStockData(generateStockData(selectedStock));
    setCurrentStep(0);
    setPrediction(null);
  }, [selectedStock]);

  // 绘制图表（带动画效果）
  const drawChart = (animationStep = 'complete') => {
    const canvas = chartRef.current;
    if (!canvas || stockData.length === 0) return;
    
    const ctx = canvas.getContext('2d');
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 设置画布大小
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    
    // 计算价格范围
    const prices = stockData.map(d => parseFloat(d.close));
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const priceRange = maxPrice - minPrice;
    const padding = 40;
    
    // 绘制网格背景
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 5; i++) {
      const y = padding + (i * (canvasHeight - 2 * padding)) / 4;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(canvasWidth - padding, y);
      ctx.stroke();
    }
    
    // 绘制坐标轴标签
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = '10px Arial';
    
    // Y轴价格标签
    for (let i = 0; i <= 4; i++) {
      const price = minPrice + (i * priceRange) / 4;
      const y = canvasHeight - padding - (i * (canvasHeight - 2 * padding)) / 4;
      ctx.fillText(`${price.toFixed(0)}`, 5, y + 3);
    }
    
    // 根据动画步骤决定显示内容
    let dataPointsToShow = stockData.length;
    let showPrediction = false;
    let lineAlpha = 1;
    
    if (animationStep === 'animating') {
      dataPointsToShow = Math.floor(showingDataPoints);
      lineAlpha = Math.min(1, showingDataPoints / stockData.length);
    } else if (animationStep === 'prediction') {
      dataPointsToShow = stockData.length;
      showPrediction = true;
      lineAlpha = 1;
    }
    
    // 绘制历史价格线（渐进式）
    if (dataPointsToShow > 1) {
      ctx.strokeStyle = `rgba(76, 205, 196, ${lineAlpha})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      for (let i = 0; i < Math.min(dataPointsToShow, stockData.length); i++) {
        const data = stockData[i];
        const x = padding + (i * (canvasWidth - 2 * padding)) / (stockData.length - 1);
        const y = canvasHeight - padding - ((parseFloat(data.close) - minPrice) / priceRange) * (canvasHeight - 2 * padding);
        
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    }
    
    // 绘制数据点（逐个出现）
    for (let i = 0; i < Math.min(dataPointsToShow, stockData.length); i++) {
      const data = stockData[i];
      const x = padding + (i * (canvasWidth - 2 * padding)) / (stockData.length - 1);
      const y = canvasHeight - padding - ((parseFloat(data.close) - minPrice) / priceRange) * (canvasHeight - 2 * padding);
      
      // 点的动画效果
      const pointAlpha = i < dataPointsToShow - 1 ? 1 : (dataPointsToShow - i);
      const pointSize = i < dataPointsToShow - 1 ? 4 : 4 * pointAlpha;
      
      ctx.fillStyle = `rgba(76, 205, 196, ${pointAlpha})`;
      ctx.beginPath();
      ctx.arc(x, y, pointSize, 0, 2 * Math.PI);
      ctx.fill();
      
      // 显示当前点的价格（最新点）
      if (i === Math.floor(dataPointsToShow) - 1 && animationStep === 'animating') {
        ctx.fillStyle = 'white';
        ctx.font = '12px Arial';
        ctx.fillText(`${data.close}`, x + 10, y - 10);
      }
    }
    
    // X轴日期标签
    for (let i = 0; i < Math.min(dataPointsToShow, stockData.length); i++) {
      if (i % 5 === 0) {
        const data = stockData[i];
        const x = padding + (i * (canvasWidth - 2 * padding)) / (stockData.length - 1);
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.font = '10px Arial';
        ctx.translate(x, canvasHeight - 5);
        ctx.rotate(-Math.PI / 4);
        ctx.fillText(data.date, 0, 0);
        ctx.restore();
      }
    }
    
    // 绘制预测结果（带动画效果）
    if (showPrediction && prediction) {
      const lastData = stockData[stockData.length - 1];
      const lastX = padding + ((stockData.length - 1) * (canvasWidth - 2 * padding)) / (stockData.length - 1);
      const lastY = canvasHeight - padding - ((parseFloat(lastData.close) - minPrice) / priceRange) * (canvasHeight - 2 * padding);
      
      const predictedPrice = parseFloat(prediction.price);
      const predictedY = canvasHeight - padding - ((predictedPrice - minPrice) / priceRange) * (canvasHeight - 2 * padding);
      const predictedX = canvasWidth - padding + 30;
      
      // 预测线动画
      const lineProgress = Math.min(1, animationProgress);
      const currentPredX = lastX + (predictedX - lastX) * lineProgress;
      const currentPredY = lastY + (predictedY - lastY) * lineProgress;
      
      ctx.strokeStyle = '#667eea';
      ctx.lineWidth = 3;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(currentPredX, currentPredY);
      ctx.stroke();
      ctx.setLineDash([]);
      
      // 预测点
      if (lineProgress > 0.8) {
        const pointAlpha = (lineProgress - 0.8) / 0.2;
        ctx.fillStyle = `rgba(102, 126, 234, ${pointAlpha})`;
        ctx.beginPath();
        ctx.arc(predictedX, predictedY, 6 * pointAlpha, 0, 2 * Math.PI);
        ctx.fill();
        
        // 预测标签
        if (pointAlpha > 0.5) {
          ctx.fillStyle = `rgba(255, 255, 255, ${pointAlpha})`;
          ctx.font = '12px Arial';
          ctx.fillText(`预测: ${prediction.price}`, predictedX - 30, predictedY - 10);
        }
      }
    }
  };

  // 数据可视化动画
  const startDataAnimation = () => {
    setIsAnimating(true);
    setShowingDataPoints(0);
    setAnimationProgress(0);
    
    const duration = 3000; // 3秒完成数据动画
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // 数据点逐步显示
      setShowingDataPoints(progress * stockData.length);
      drawChart('animating');
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
        drawChart('complete');
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
  };
  
  // 预测动画
  const startPredictionAnimation = () => {
    if (!prediction) return;
    
    const duration = 2000; // 2秒完成预测动画
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      setAnimationProgress(progress);
      drawChart('prediction');
      
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };
    
    animationRef.current = requestAnimationFrame(animate);
  };
  
  // 清理动画
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);
  
  // 当数据变化时启动动画
  useEffect(() => {
    if (stockData.length > 0 && !isLoading) {
      setTimeout(() => startDataAnimation(), 500);
    }
  }, [stockData]);
  
  // 当预测完成时启动预测动画
  useEffect(() => {
    if (prediction && !isLoading) {
      setTimeout(() => startPredictionAnimation(), 300);
    }
  }, [prediction]);
  
  // 重播动画
  const replayAnimation = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    
    // 重置状态
    setIsAnimating(false);
    setAnimationProgress(0);
    setShowingDataPoints(0);
    
    // 重新开始动画
    setTimeout(() => {
      startDataAnimation();
      if (prediction) {
        setTimeout(() => startPredictionAnimation(), 3500);
      }
    }, 100);
  };

  const runPrediction = async () => {
    setIsLoading(true);
    setPrediction(null);
    setCurrentStep(0);
    
    // 步骤1: 数据预处理
    setCurrentStep(1);
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // 步骤2: 序列分析
    setCurrentStep(2);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // 步骤3: LSTM训练
    setCurrentStep(3);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 步骤4: 模式识别
    setCurrentStep(4);
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // 步骤5: 预测生成
    setCurrentStep(5);
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const lastPrice = parseFloat(stockData[stockData.length - 1]?.close || 150);
    const predictedPrice = lastPrice + (Math.random() - 0.5) * 10;
    const confidence = 75 + Math.random() * 20;
    
    setPrediction({
      price: predictedPrice.toFixed(2),
      confidence: confidence.toFixed(1),
      change: ((predictedPrice - lastPrice) / lastPrice * 100).toFixed(2)
    });
    
    setCurrentStep(6);
    setIsLoading(false);
  };

  // 处理步骤数据
  const steps = [
    { title: '数据预处理', desc: '标准化价格和成交量数据' },
    { title: '序列分析', desc: '构建30天时间窗口' },
    { title: 'LSTM训练', desc: '学习长期依赖关系' },
    { title: '模式识别', desc: '识别价格波动模式' },
    { title: '预测生成', desc: '输出未来价格预测' },
    { title: '完成', desc: '预测结果已生成' }
  ];

  return (
    <StockContainer>
      <TopSection>
        <Section
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>
            📊 历史数据分析
          </SectionTitle>
          
          <InfoBox>
            <h4>🎯 预测目标</h4>
            <p>
              基于某只股票过去30天的"开盘价、收盘价、成交量"数据，
              使用LSTM神经网络预测未来1天的收盘价。
            </p>
          </InfoBox>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ color: 'rgba(255, 255, 255, 0.8)', display: 'block', marginBottom: '0.5rem' }}>
              选择股票：
            </label>
            <StyledSelect 
              value={selectedStock} 
              onChange={(e) => setSelectedStock(e.target.value)}
            >
              <option value="AAPL">苹果 (AAPL)</option>
              <option value="TSLA">特斯拉 (TSLA)</option>
              <option value="MSFT">微软 (MSFT)</option>
            </StyledSelect>
          </div>

          <DataTable>
            <Table>
              <thead>
                <tr>
                  <th>日期</th>
                  <th>开盘价</th>
                  <th>收盘价</th>
                  <th>成交量</th>
                </tr>
              </thead>
              <tbody>
                {stockData.slice(-7).map((day, index) => (
                  <tr key={index}>
                    <td>{day.date}</td>
                    <td>{day.open}</td>
                    <td>{day.close}</td>
                    <td>{day.volume}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </DataTable>

          <ActionButton
            onClick={runPrediction}
            disabled={isLoading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isLoading ? '🔄 LSTM 预测中...' : '🚀 开始预测'}
          </ActionButton>
        </Section>

        <Section
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <SectionTitle>
            🎯 LSTM预测结果
          </SectionTitle>

          <InfoBox>
            <h4>🧠 LSTM优势</h4>
            <p>
              区别于传统的"移动平均"等简单方法，LSTM能捕捉股价的"长期波动关联"
              （如"某季度财报利好→股价上涨后，后续2周的回调趋势"），而非仅看短期数据。
            </p>
          </InfoBox>

          {isLoading && (
            <LoadingIndicator
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div>
                🔄 LSTM正在分析时序模式...<br/>
                <small>模型正在学习长期依赖关系</small>
              </div>
            </LoadingIndicator>
          )}

          {prediction && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <PredictionCard>
                              <PredictionValue>
                {prediction.price}
              </PredictionValue>
                <PredictionLabel>
                  预测明日收盘价
                </PredictionLabel>
              </PredictionCard>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ 
                  background: 'rgba(0, 0, 0, 0.2)', 
                  padding: '1rem', 
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#a8edea' }}>
                    {prediction.change > 0 ? '+' : ''}{prediction.change}%
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                    预期涨跌幅
                  </div>
                </div>
                
                <div style={{ 
                  background: 'rgba(0, 0, 0, 0.2)', 
                  padding: '1rem', 
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#a8edea' }}>
                    {prediction.confidence}%
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                    模型置信度
                  </div>
                </div>
              </div>

              <div style={{ 
                marginTop: '1rem', 
                padding: '1rem', 
                background: 'rgba(0, 0, 0, 0.2)', 
                borderRadius: '8px',
                fontSize: '0.9rem',
                color: 'rgba(255, 255, 255, 0.8)'
              }}>
                <strong>预测原理：</strong><br/>
                LSTM通过分析过去30天的价格波动模式、成交量变化和市场趋势，
                识别出股价的长期依赖关系，从而做出智能预测。
              </div>
            </motion.div>
          )}
        </Section>
      </TopSection>

      <ChartSection
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <SectionTitle>
          📈 预测分析图表
        </SectionTitle>
        
        {/* 预测步骤显示 */}
        {(isLoading || currentStep > 0) && (
          <div style={{ marginBottom: '2rem' }}>
            <h4 style={{ color: 'rgba(255, 255, 255, 0.9)', marginBottom: '1rem' }}>
              🔄 LSTM分析过程
            </h4>
            <ProcessSteps>
              {steps.map((step, index) => (
                <ProcessStep
                  key={index}
                  $active={currentStep > index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="step-number">{index + 1}</div>
                  <div className="step-title">{step.title}</div>
                  <div className="step-desc">{step.desc}</div>
                </ProcessStep>
              ))}
            </ProcessSteps>
          </div>
        )}

        {/* 图表显示 */}
        <div>
          <h4 style={{ color: 'rgba(255, 255, 255, 0.9)', marginBottom: '1rem' }}>
            📊 价格走势与预测
            {isAnimating && (
              <span style={{ 
                marginLeft: '1rem', 
                fontSize: '0.8rem', 
                color: '#4ecdc4',
                animation: 'pulse 1.5s infinite'
              }}>
                正在绘制数据点... ({Math.floor(showingDataPoints)}/{stockData.length})
              </span>
            )}
          </h4>
          <ChartCanvas ref={chartRef} />
          
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '2rem',
            marginTop: '1rem',
            fontSize: '0.9rem'
          }}>
            <div style={{ color: '#4ecdc4', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '20px', height: '3px', background: '#4ecdc4' }}></div>
              历史价格
            </div>
            {prediction && (
              <div style={{ color: '#667eea', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '20px', height: '3px', background: '#667eea', borderStyle: 'dashed' }}></div>
                预测价格
              </div>
            )}
          </div>
          
          <AnimationControls>
            <AnimationButton
              onClick={replayAnimation}
              disabled={isAnimating || isLoading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔄 重播动画
            </AnimationButton>
            {stockData.length > 0 && (
              <AnimationButton
                onClick={startDataAnimation}
                disabled={isAnimating || isLoading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                📊 数据展示
              </AnimationButton>
            )}
            {prediction && (
              <AnimationButton
                onClick={startPredictionAnimation}
                disabled={isAnimating || isLoading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🎯 预测演示
              </AnimationButton>
            )}
          </AnimationControls>
        </div>

        {/* LSTM优势说明 */}
        <div style={{ 
          marginTop: '2rem',
          background: 'rgba(76, 205, 196, 0.1)', 
          padding: '1.5rem', 
          borderRadius: '10px',
          border: '1px solid rgba(76, 205, 196, 0.3)'
        }}>
          <h4 style={{ color: '#4ecdc4', marginBottom: '1rem' }}>🧠 LSTM深度分析能力</h4>
          <div style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.6' }}>
            <p style={{ marginBottom: '0.5rem' }}>
              <strong>• 长期记忆:</strong> 不同于移动平均等简单方法，LSTM能够记住30天前的重要事件对当前价格的影响
            </p>
            <p style={{ marginBottom: '0.5rem' }}>
              <strong>• 模式识别:</strong> 自动学习"财报发布→股价上涨→后续回调"等复杂的时序关联
            </p>
            <p>
              <strong>• 多维分析:</strong> 同时考虑开盘价、收盘价、成交量的相互作用，而非单一指标
            </p>
          </div>
        </div>
      </ChartSection>
    </StockContainer>
  );
}

export default StockPrediction;
