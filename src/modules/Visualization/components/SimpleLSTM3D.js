import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import styled from 'styled-components';
import { motion } from 'framer-motion';

// 简化的3D场景容器
const SimpleSceneContainer = styled.div`
  width: 100%;
  height: 600px;
  background: linear-gradient(135deg, 
    rgba(15, 15, 30, 0.95) 0%, 
    rgba(25, 25, 45, 0.9) 50%,
    rgba(35, 35, 55, 0.85) 100%
  );
  border-radius: 20px;
  position: relative;
  overflow: hidden;
  border: 2px solid rgba(120, 119, 198, 0.3);
  box-shadow: 
    inset 0 0 50px rgba(120, 119, 198, 0.1),
    0 0 50px rgba(0, 0, 0, 0.5);
`;

// 控制面板
const ControlPanel = styled(motion.div)`
  position: absolute;
  top: 20px;
  left: 20px;
  background: rgba(15, 15, 30, 0.9);
  border: 1px solid rgba(120, 119, 198, 0.3);
  border-radius: 15px;
  padding: 1rem;
  backdrop-filter: blur(10px);
  z-index: 10;
  color: white;
`;

const ControlButton = styled.button`
  background: ${props => props.active ? 
    'linear-gradient(135deg, #7877c6, #4ecdc4)' : 
    'rgba(255, 255, 255, 0.1)'
  };
  border: 1px solid ${props => props.active ? '#7877c6' : 'rgba(255, 255, 255, 0.2)'};
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  margin: 0.2rem;
  font-size: 0.8rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: linear-gradient(135deg, #7877c6, #4ecdc4);
    transform: translateY(-1px);
  }
`;

// 简化的LSTM节点
function SimpleLSTMNode({ position, timeStep, isActive, data }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current && isActive) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.3;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group position={position}>
      {/* 主节点 */}
      <mesh ref={meshRef}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial 
          color={isActive ? '#4ecdc4' : '#5a5a7a'}
          emissive={isActive ? '#1a4a4a' : '#000000'}
          emissiveIntensity={0.3}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* 连接点 */}
      <Sphere position={[-1, 0, 0]} args={[0.2]}>
        <meshStandardMaterial color="#ff6b6b" emissive="#ff6b6b" emissiveIntensity={0.3} />
      </Sphere>
      
      <Sphere position={[1, 0, 0]} args={[0.2]}>
        <meshStandardMaterial color="#4ecdc4" emissive="#4ecdc4" emissiveIntensity={0.3} />
      </Sphere>

      {/* 标签 */}
      <Text
        position={[0, 2, 0]}
        fontSize={0.4}
        color={isActive ? '#4ecdc4' : '#cccccc'}
        anchorX="center"
        anchorY="middle"
      >
        t={timeStep}
      </Text>
    </group>
  );
}

// 连接线组件
function SimpleConnection({ start, end, active }) {
  const points = useMemo(() => [
    new THREE.Vector3(...start),
    new THREE.Vector3(...end)
  ], [start, end]);

  return (
    <group>
      <mesh position={[
        (start[0] + end[0]) / 2,
        (start[1] + end[1]) / 2,
        (start[2] + end[2]) / 2
      ]}>
        <cylinderGeometry args={[0.05, 0.05, THREE.Vector3.fromArray(start).distanceTo(THREE.Vector3.fromArray(end)), 8]} />
        <meshStandardMaterial 
          color={active ? '#4ecdc4' : '#666666'}
          emissive={active ? '#2a6a6a' : '#000000'}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
}

// 主3D场景
function SimpleScene3D({ data, currentTime }) {
  const sequence = data.sequence || ['今天', '天气', '很', '好'];
  
  const nodes = useMemo(() => {
    return sequence.map((token, index) => ({
      position: [(index - sequence.length / 2) * 3, 0, 0],
      timeStep: index,
      token: token,
      data: {
        active: index === currentTime
      }
    }));
  }, [sequence, currentTime]);

  return (
    <>
      {/* 光照 */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} />
      <pointLight position={[5, 5, 5]} intensity={0.6} color="#7877c6" />

      {/* 网格 */}
      <gridHelper args={[20, 20]} position={[0, -3, 0]} color="#333366" />

      {/* LSTM节点 */}
      {nodes.map((node, index) => (
        <SimpleLSTMNode
          key={index}
          position={node.position}
          timeStep={node.timeStep}
          isActive={index === currentTime}
          data={node.data}
        />
      ))}

      {/* 连接线 */}
      {nodes.map((node, index) => {
        if (index < nodes.length - 1) {
          return (
            <SimpleConnection
              key={`conn-${index}`}
              start={node.position}
              end={nodes[index + 1].position}
              active={index < currentTime}
            />
          );
        }
        return null;
      })}

      {/* 序列标签 */}
      {nodes.map((node, index) => (
        <Text
          key={`label-${index}`}
          position={[node.position[0], -1.5, node.position[2]]}
          fontSize={0.3}
          color={index === currentTime ? '#4ecdc4' : '#cccccc'}
          anchorX="center"
          anchorY="middle"
        >
          {node.token}
        </Text>
      ))}

      {/* 相机控制 */}
      <OrbitControls 
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        maxPolarAngle={Math.PI * 0.9}
        minDistance={5}
        maxDistance={25}
      />
    </>
  );
}

// 主组件
function SimpleLSTM3D({ data }) {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // 自动播放
  React.useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          const maxTime = (data.sequence?.length || 4) - 1;
          return prev >= maxTime ? 0 : prev + 1;
        });
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isPlaying, data.sequence]);

  return (
    <SimpleSceneContainer>
      {/* 控制面板 */}
      <ControlPanel
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
          🎮 简化控制台
        </div>
        
        <div style={{ marginBottom: '1rem' }}>
          <ControlButton 
            active={isPlaying}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? '⏸️ 暂停' : '▶️ 播放'}
          </ControlButton>
          <ControlButton onClick={() => setCurrentTime(0)}>
            🔄 重置
          </ControlButton>
        </div>

        <div>
          <div style={{ fontSize: '0.8rem', marginBottom: '0.3rem' }}>
            时间步: {currentTime}
          </div>
          <input
            type="range"
            min="0"
            max={(data.sequence?.length || 4) - 1}
            value={currentTime}
            onChange={(e) => setCurrentTime(parseInt(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>
      </ControlPanel>

      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [8, 8, 8], fov: 60 }}
        style={{ width: '100%', height: '100%' }}
      >
        <SimpleScene3D 
          data={data} 
          currentTime={currentTime}
        />
      </Canvas>
    </SimpleSceneContainer>
  );
}

export default SimpleLSTM3D;









