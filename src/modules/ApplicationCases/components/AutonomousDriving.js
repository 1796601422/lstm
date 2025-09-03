import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const DrivingContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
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

const SimulationCanvas = styled.canvas`
  width: 100%;
  height: 300px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 1rem;
`;

const DataPanel = styled.div`
  background: rgba(0, 0, 0, 0.2);
  border-radius: 10px;
  padding: 1rem;
  margin-bottom: 1.5rem;
`;

const DataRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.9rem;
  
  &:last-child {
    border-bottom: none;
  }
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

const PredictionResult = styled(motion.div)`
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%);
  border: 1px solid rgba(102, 126, 234, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1rem;
`;

function AutonomousDriving() {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const [vehicleData, setVehicleData] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);

  // 初始化车辆数据
  useEffect(() => {
    const initialData = [];
    for (let i = 0; i < 10; i++) {
      initialData.push({
        frame: i,
        position: { x: 100 + i * 5, y: 150 },
        velocity: { x: 5 + Math.random() * 2, y: (Math.random() - 0.5) * 0.5 },
        angle: Math.random() * 10 - 5,
        turnSignal: i > 6 ? 'left' : 'none'
      });
    }
    setVehicleData(initialData);
  }, []);

  // 绘制模拟场景
  const drawSimulation = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    
    // 清空画布
    ctx.clearRect(0, 0, width, height);
    
    // 绘制道路
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 5]);
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
    
    // 绘制车道线
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 1;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(0, height / 2 - 30);
    ctx.lineTo(width, height / 2 - 30);
    ctx.moveTo(0, height / 2 + 30);
    ctx.lineTo(width, height / 2 + 30);
    ctx.stroke();
    
    // 绘制历史轨迹
    if (vehicleData.length > 0) {
      ctx.strokeStyle = 'rgba(168, 237, 234, 0.6)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      vehicleData.forEach((data, index) => {
        if (index === 0) {
          ctx.moveTo(data.position.x, data.position.y);
        } else {
          ctx.lineTo(data.position.x, data.position.y);
        }
      });
      ctx.stroke();
      
      // 绘制车辆位置点
      vehicleData.forEach((data, index) => {
        ctx.fillStyle = index === vehicleData.length - 1 ? '#ff6b6b' : 'rgba(168, 237, 234, 0.8)';
        ctx.beginPath();
        ctx.arc(data.position.x, data.position.y, index === vehicleData.length - 1 ? 8 : 4, 0, 2 * Math.PI);
        ctx.fill();
        
        // 绘制转向信号
        if (data.turnSignal === 'left' && index === vehicleData.length - 1) {
          ctx.fillStyle = '#ffa726';
          ctx.font = '16px Arial';
          ctx.fillText('🔄', data.position.x - 15, data.position.y - 15);
        }
      });
    }
    
    // 绘制预测轨迹
    if (prediction) {
      ctx.strokeStyle = '#667eea';
      ctx.lineWidth = 3;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      const lastPos = vehicleData[vehicleData.length - 1].position;
      ctx.moveTo(lastPos.x, lastPos.y);
      
      prediction.trajectory.forEach(point => {
        ctx.lineTo(point.x, point.y);
      });
      ctx.stroke();
      
      // 绘制预测点
      prediction.trajectory.forEach((point, index) => {
        ctx.fillStyle = '#667eea';
        ctx.beginPath();
        ctx.arc(point.x, point.y, 6, 0, 2 * Math.PI);
        ctx.fill();
        
        if (index === prediction.trajectory.length - 1) {
          ctx.fillStyle = '#ffffff';
          ctx.font = '12px Arial';
          ctx.fillText('预测', point.x - 15, point.y - 15);
        }
      });
    }
  };

  // 运行LSTM预测
  const runPrediction = async () => {
    setIsSimulating(true);
    setPrediction(null);
    
    // 模拟LSTM处理过程
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const lastData = vehicleData[vehicleData.length - 1];
    const trajectory = [];
    
    // 生成预测轨迹（模拟变道行为）
    for (let i = 1; i <= 3; i++) {
      const x = lastData.position.x + lastData.velocity.x * i * 10;
      const y = lastData.position.y + (lastData.turnSignal === 'left' ? -i * 8 : 0);
      trajectory.push({ x, y });
    }
    
    setPrediction({
      trajectory,
      confidence: 85 + Math.random() * 10,
      action: lastData.turnSignal === 'left' ? '左变道' : '直行',
      timeToAction: '1.2秒'
    });
    
    setIsSimulating(false);
  };

  // 更新画布
  useEffect(() => {
    drawSimulation();
  }, [vehicleData, prediction]);

  // 设置画布大小
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    }
  }, []);

  return (
    <DrivingContainer>
      <Section
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <SectionTitle>
          🎥 车辆行为分析
        </SectionTitle>
        
        <InfoBox>
          <h4>🎯 预测目标</h4>
          <p>
            基于过去10帧视频中"前车的位置、速度、转向角度"，
            预测未来3帧前车是否会变道，为自动驾驶决策提供提前量。
          </p>
        </InfoBox>

        <SimulationCanvas ref={canvasRef} />
        
        <DataPanel>
          <h4 style={{ color: '#a8edea', marginBottom: '1rem' }}>实时传感器数据</h4>
          {vehicleData.slice(-5).map((data, index) => (
            <DataRow key={index}>
              <span>帧 {data.frame}</span>
              <span>位置: ({data.position.x.toFixed(0)}, {data.position.y.toFixed(0)})</span>
              <span>速度: {Math.sqrt(data.velocity.x**2 + data.velocity.y**2).toFixed(1)} m/s</span>
              <span style={{ color: data.turnSignal === 'left' ? '#ffa726' : 'inherit' }}>
                {data.turnSignal === 'left' ? '🔄 左转信号' : '➡️ 直行'}
              </span>
            </DataRow>
          ))}
        </DataPanel>

        <ActionButton
          onClick={runPrediction}
          disabled={isSimulating}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isSimulating ? '🔄 LSTM 分析中...' : '🚀 开始预测'}
        </ActionButton>
      </Section>

      <Section
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <SectionTitle>
          🎯 轨迹预测结果
        </SectionTitle>

        <InfoBox>
          <h4>🧠 LSTM优势</h4>
          <p>
            LSTM能学习"车辆运动的时序规律"（如"前车打转向灯→1秒后开始变道"的关联），
            识别出复杂的驾驶行为模式，为自动驾驶系统提供准确的预判能力。
          </p>
        </InfoBox>

        {isSimulating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '2rem',
              color: 'rgba(255, 255, 255, 0.7)'
            }}
          >
            <div>
              🔄 LSTM正在分析车辆行为模式...<br/>
              <small>处理转向信号、位置变化和速度趋势</small>
            </div>
          </motion.div>
        )}

        {prediction && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <PredictionResult>
              <h4 style={{ color: '#a8edea', marginBottom: '1rem' }}>预测结果</h4>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ 
                  background: 'rgba(0, 0, 0, 0.2)', 
                  padding: '1rem', 
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#ffffff' }}>
                    {prediction.action}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                    预测行为
                  </div>
                </div>
                
                <div style={{ 
                  background: 'rgba(0, 0, 0, 0.2)', 
                  padding: '1rem', 
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#a8edea' }}>
                    {prediction.confidence.toFixed(1)}%
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                    预测置信度
                  </div>
                </div>
              </div>

              <div style={{ 
                background: 'rgba(0, 0, 0, 0.2)', 
                padding: '1rem', 
                borderRadius: '8px',
                textAlign: 'center',
                marginBottom: '1rem'
              }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#ffa726' }}>
                  {prediction.timeToAction}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                  预计执行时间
                </div>
              </div>

              <div style={{ 
                padding: '1rem', 
                background: 'rgba(0, 0, 0, 0.2)', 
                borderRadius: '8px',
                fontSize: '0.9rem',
                color: 'rgba(255, 255, 255, 0.8)'
              }}>
                <strong>安全建议：</strong><br/>
                根据LSTM分析，前车有{prediction.confidence.toFixed(0)}%概率将在{prediction.timeToAction}内{prediction.action}。
                建议保持安全距离，准备相应的避让动作。
              </div>
            </PredictionResult>
          </motion.div>
        )}
      </Section>
    </DrivingContainer>
  );
}

export default AutonomousDriving;









