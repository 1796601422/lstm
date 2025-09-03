import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const BeltContainer = styled.div`
  width: 100%;
  height: 400px;
  position: relative;
  background: linear-gradient(to bottom, #E1F5FE 0%, #B3E5FC 100%);
  border-radius: 15px;
  overflow: hidden;
  border: 2px solid #0277BD;
`;

const Belt = styled.div`
  position: absolute;
  bottom: 150px;
  left: 0;
  right: 0;
  height: 60px;
  background: repeating-linear-gradient(
    90deg,
    #8D6E63 0px,
    #8D6E63 20px,
    #A1887F 20px,
    #A1887F 40px
  );
  border: 3px solid #5D4037;
  border-radius: 30px;
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 2px;
    background: #3E2723;
    transform: translateY(-50%);
  }
`;

const InfoBall = styled(motion.div)`
  position: absolute;
  bottom: 160px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  color: white;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  border: 2px solid white;
  z-index: 10;
  
  ${props => props.$important ? `
    background: linear-gradient(45deg, #FF6B6B, #FF8E53);
    box-shadow: 0 0 20px rgba(255, 107, 107, 0.6);
  ` : `
    background: linear-gradient(45deg, #95A5A6, #BDC3C7);
    opacity: 0.7;
  `}
`;

const Gate = styled(motion.div)`
  position: absolute;
  bottom: 120px;
  width: 80px;
  height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 5;
`;

const GateBody = styled(motion.div)`
  width: 60px;
  height: 80px;
  background: linear-gradient(45deg, #607D8B, #78909C);
  border-radius: 15px;
  border: 3px solid #37474F;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 15px solid transparent;
    border-right: 15px solid transparent;
    border-top: 15px solid #37474F;
  }
`;

const GateValve = styled(motion.div)`
  position: absolute;
  top: -20px;
  width: 40px;
  height: 40px;
  background: linear-gradient(45deg, #FFC107, #FFD54F);
  border-radius: 50%;
  border: 3px solid #FF8F00;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  cursor: pointer;
`;

const GateLabel = styled.div`
  margin-top: 10px;
  font-size: 11px;
  font-weight: bold;
  color: #37474F;
  text-align: center;
  background: white;
  padding: 4px 8px;
  border-radius: 10px;
  border: 2px solid #37474F;
`;

const Robot = styled(motion.div)`
  position: absolute;
  bottom: 240px;
  left: 50px;
  width: 50px;
  height: 50px;
  background: linear-gradient(45deg, #4CAF50, #66BB6A);
  border-radius: 25% 25% 50% 50%;
  border: 3px solid #2E7D32;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  
  &::before {
    content: '';
    position: absolute;
    top: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 20px;
    height: 8px;
    background: #2E7D32;
    border-radius: 4px;
  }
`;

const Speaker = styled(motion.div)`
  position: absolute;
  bottom: 240px;
  right: 50px;
  width: 60px;
  height: 60px;
  background: linear-gradient(45deg, #9C27B0, #BA68C8);
  border-radius: 50% 10% 50% 50%;
  border: 3px solid #6A1B9A;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  
  &::after {
    content: '';
    position: absolute;
    right: -15px;
    top: 50%;
    transform: translateY(-50%);
    width: 0;
    height: 0;
    border-left: 15px solid #6A1B9A;
    border-top: 15px solid transparent;
    border-bottom: 15px solid transparent;
  }
`;

const OutputBubble = styled(motion.div)`
  position: absolute;
  bottom: 320px;
  right: 20px;
  background: white;
  padding: 15px;
  border-radius: 20px;
  border: 3px solid #9C27B0;
  font-weight: bold;
  color: #6A1B9A;
  max-width: 200px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  
  &::after {
    content: '';
    position: absolute;
    bottom: -15px;
    right: 30px;
    width: 0;
    height: 0;
    border-left: 15px solid transparent;
    border-right: 15px solid transparent;
    border-top: 15px solid white;
  }
`;

const TrashBin = styled(motion.div)`
  position: absolute;
  bottom: 60px;
  left: 200px;
  width: 40px;
  height: 40px;
  background: linear-gradient(45deg, #795548, #8D6E63);
  border-radius: 5px 5px 10px 10px;
  border: 2px solid #3E2723;
  
  &::before {
    content: '';
    position: absolute;
    top: -8px;
    left: -5px;
    right: -5px;
    height: 8px;
    background: #5D4037;
    border-radius: 4px;
  }
  
  &::after {
    content: '🗑️';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 1rem;
  }
`;

function ConveyorBelt({ scenario, currentStep, isPlaying, onStepComplete }) {
  const [activeBalls, setActiveBalls] = useState([]);
  const [gateStates, setGateStates] = useState({
    forget: false,
    input: false,
    output: false
  });
  const [outputText, setOutputText] = useState('');

  useEffect(() => {
    if (!isPlaying) return;

    const stepTimeout = setTimeout(() => {
      switch (currentStep) {
        case 0:
          // 显示输入信息球
          const inputBalls = [
            ...scenario.importantInfo.map((info, index) => ({
              id: `important-${index}`,
              text: info,
              important: true,
              x: 50 + index * 80
            })),
            ...scenario.unimportantInfo.map((info, index) => ({
              id: `unimportant-${index}`,
              text: info,
              important: false,
              x: 50 + (scenario.importantInfo.length + index) * 80
            }))
          ];
          setActiveBalls(inputBalls);
          setTimeout(onStepComplete, 2000);
          break;
          
        case 1:
          // 遗忘门激活
          setGateStates(prev => ({ ...prev, forget: true }));
          setTimeout(() => {
            // 移除不重要的球
            setActiveBalls(prev => prev.filter(ball => ball.important));
            setTimeout(onStepComplete, 1000);
          }, 1500);
          break;
          
        case 2:
          // 输入门激活
          setGateStates(prev => ({ ...prev, input: true }));
          setTimeout(onStepComplete, 2000);
          break;
          
        case 3:
          // 球移动到输出位置
          setActiveBalls(prev => 
            prev.map(ball => ({ ...ball, x: 450 }))
          );
          setTimeout(() => {
            setGateStates(prev => ({ ...prev, output: true }));
            setTimeout(onStepComplete, 1000);
          }, 1500);
          break;
          
        case 4:
          // 显示输出结果
          setOutputText(scenario.output);
          setActiveBalls([]);
          setTimeout(onStepComplete, 2000);
          break;
          
        default:
          break;
      }
    }, 500);

    return () => clearTimeout(stepTimeout);
  }, [currentStep, isPlaying, scenario, onStepComplete]);

  // 重置状态
  useEffect(() => {
    if (!isPlaying) {
      setActiveBalls([]);
      setGateStates({ forget: false, input: false, output: false });
      setOutputText('');
    }
  }, [isPlaying]);

  return (
    <BeltContainer>
      {/* 传送带 */}
      <Belt />
      
      {/* 小机器人 */}
      <Robot
        animate={{
          scale: gateStates.input ? [1, 1.2, 1] : 1,
          rotate: gateStates.input ? [0, 10, -10, 0] : 0
        }}
        transition={{ duration: 0.5, repeat: gateStates.input ? 3 : 0 }}
      >
        🤖
      </Robot>

      {/* 遗忘门 */}
      <Gate style={{ left: '180px' }}>
        <GateValve
          animate={{
            rotate: gateStates.forget ? 90 : 0,
            scale: gateStates.forget ? 1.1 : 1
          }}
          transition={{ duration: 0.5 }}
        >
          🔄
        </GateValve>
        <GateBody
          animate={{
            backgroundColor: gateStates.forget ? '#F44336' : '#607D8B'
          }}
        >
          🚪
        </GateBody>
        <GateLabel>遗忘门</GateLabel>
      </Gate>

      {/* 输入门 */}
      <Gate style={{ left: '280px' }}>
        <GateValve
          animate={{
            rotate: gateStates.input ? 90 : 0,
            scale: gateStates.input ? 1.1 : 1
          }}
          transition={{ duration: 0.5 }}
        >
          🔄
        </GateValve>
        <GateBody
          animate={{
            backgroundColor: gateStates.input ? '#4CAF50' : '#607D8B'
          }}
        >
          📥
        </GateBody>
        <GateLabel>输入门</GateLabel>
      </Gate>

      {/* 输出门 */}
      <Gate style={{ left: '380px' }}>
        <GateValve
          animate={{
            rotate: gateStates.output ? 90 : 0,
            scale: gateStates.output ? 1.1 : 1
          }}
          transition={{ duration: 0.5 }}
        >
          🔄
        </GateValve>
        <GateBody
          animate={{
            backgroundColor: gateStates.output ? '#2196F3' : '#607D8B'
          }}
        >
          📤
        </GateBody>
        <GateLabel>输出门</GateLabel>
      </Gate>

      {/* 小喇叭 */}
      <Speaker
        animate={{
          scale: gateStates.output ? [1, 1.2, 1] : 1
        }}
        transition={{ duration: 0.5, repeat: gateStates.output ? 3 : 0 }}
      >
        📢
      </Speaker>

      {/* 垃圾桶 */}
      <TrashBin
        animate={{
          scale: gateStates.forget ? [1, 1.1, 1] : 1
        }}
        transition={{ duration: 0.3, repeat: gateStates.forget ? 5 : 0 }}
      />

      {/* 信息球 */}
      <AnimatePresence>
        {activeBalls.map((ball) => (
          <InfoBall
            key={ball.id}
            $important={ball.important}
            initial={{ x: ball.x, scale: 0 }}
            animate={{ 
              x: ball.x, 
              scale: 1,
              y: gateStates.forget && !ball.important ? 100 : 0
            }}
            exit={{ 
              scale: 0,
              y: gateStates.forget && !ball.important ? 100 : 0
            }}
            transition={{ 
              duration: 0.8,
              type: "spring",
              stiffness: 100
            }}
          >
            {ball.text.slice(0, 4)}
          </InfoBall>
        ))}
      </AnimatePresence>

      {/* 输出气泡 */}
      <AnimatePresence>
        {outputText && (
          <OutputBubble
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            {outputText}
          </OutputBubble>
        )}
      </AnimatePresence>
    </BeltContainer>
  );
}

export default ConveyorBelt;
















