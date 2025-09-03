import React, { useRef, useEffect, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Text, Line, Sphere, Cylinder } from '@react-three/drei';
import * as THREE from 'three';
import styled from 'styled-components';
import { motion } from 'framer-motion';

// 3D场景容器
const Scene3DContainer = styled.div`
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

// 3D LSTM单元节点
function LSTMNode({ position, timeStep, isActive, data, onHover }) {
  const groupRef = useRef();
  const cellRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current && isActive) {
      // 活跃节点的旋转动画
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
    
    if (cellRef.current) {
      // 细胞状态的脉动效果
      const scale = 1 + (data?.scalars?.cellStateNorm || 0) * 0.3;
      cellRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* 主LSTM单元 - 使用圆柱体更符合参考图 */}
      <Cylinder
        ref={cellRef}
        args={[0.8, 0.8, 2, 32]}
        onPointerOver={() => {setHovered(true); onHover && onHover(timeStep, true)}}
        onPointerOut={() => {setHovered(false); onHover && onHover(timeStep, false)}}
      >
        <meshStandardMaterial 
          color={isActive ? '#4ecdc4' : '#5a5a7a'}
          emissive={isActive ? '#1a4a4a' : '#000000'}
          emissiveIntensity={0.3}
          transparent
          opacity={0.85}
          roughness={0.3}
          metalness={0.1}
        />
      </Cylinder>

      {/* 输入连接点 */}
      <Sphere position={[-1.2, 0, 0]} args={[0.15]}>
        <meshStandardMaterial 
          color="#ff9999"
          emissive="#ff6b6b"
          emissiveIntensity={data?.gates?.input || 0.3}
        />
      </Sphere>

      {/* 输出连接点 */}
      <Sphere position={[1.2, 0, 0]} args={[0.15]}>
        <meshStandardMaterial 
          color="#99ff99"
          emissive="#4ecdc4"
          emissiveIntensity={data?.gates?.output || 0.3}
        />
      </Sphere>

      {/* 细胞状态传递（顶部） */}
      <Sphere position={[0, 1.2, 0]} args={[0.12]}>
        <meshStandardMaterial 
          color="#9999ff"
          emissive="#7877c6"
          emissiveIntensity={data?.scalars?.cellStateNorm || 0.3}
        />
      </Sphere>

      {/* 隐藏状态传递（底部） */}
      <Sphere position={[0, -1.2, 0]} args={[0.12]}>
        <meshStandardMaterial 
          color="#ffff99"
          emissive="#ffa726"
          emissiveIntensity={data?.scalars?.hiddenStateNorm || 0.3}
        />
      </Sphere>

      {/* 时间步标签 */}
      <Text
        position={[0, 2.5, 0]}
        fontSize={0.5}
        color={isActive ? '#4ecdc4' : '#cccccc'}
        anchorX="center"
        anchorY="middle"

      >
        X_{timeStep}
      </Text>

      {/* 悬停详细信息 */}
      {hovered && (
        <group>
          <Text
            position={[0, -2.5, 0]}
            fontSize={0.25}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            {`C: ${(data?.scalars?.cellStateNorm || 0).toFixed(3)}`}
          </Text>
          <Text
            position={[0, -2.8, 0]}
            fontSize={0.25}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            {`H: ${(data?.scalars?.hiddenStateNorm || 0).toFixed(3)}`}
          </Text>
        </group>
      )}
    </group>
  );
}

// 连接线组件 (暂时未使用)
// eslint-disable-next-line no-unused-vars
function ConnectionLine({ start, end, active = false, dataFlow = 0 }) {
  const lineRef = useRef();
  
  useFrame((state) => {
    if (lineRef.current && active) {
      const material = lineRef.current.material;
      material.opacity = 0.6 + Math.sin(state.clock.elapsedTime * 3) * 0.3;
    }
  });

  const points = useMemo(() => [
    new THREE.Vector3(...start),
    new THREE.Vector3(...end)
  ], [start, end]);

  return (
    <Line
      ref={lineRef}
      points={points}
      color={active ? '#4ecdc4' : '#666666'}
      lineWidth={active ? 4 : 2}
      transparent
      opacity={active ? 0.8 : 0.4}
    />
  );
}

// 长期记忆投影平面 - 参照图片样式
function MemoryProjection({ lstmNodes, currentTime }) {
  const groupRef = useRef();
  
  return (
    <group ref={groupRef}>
      {/* 水平投影平面 - 旋转90度展示记忆链 */}
      <mesh position={[0, -4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 15]} />
        <meshStandardMaterial 
          color="#1a1a3a"
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 记忆链节点投影 */}
      {lstmNodes.map((node, index) => {
        const x = (index - lstmNodes.length / 2) * 3;
        const projectionIntensity = node.data?.scalars?.cellStateNorm || 0.3;
        
        return (
          <group key={`memory-${index}`}>
            {/* 投影节点 */}
            <Cylinder 
              position={[x, -3.8, 0]} 
              args={[0.3, 0.3, 0.1, 16]}
            >
              <meshStandardMaterial 
                color={index <= currentTime ? '#7877c6' : '#444444'}
                emissive={index <= currentTime ? '#3a3a6a' : '#000000'}
                emissiveIntensity={projectionIntensity}
                transparent
                opacity={0.8}
              />
            </Cylinder>
            
            {/* 投影连接线 */}
            {index < lstmNodes.length - 1 && (
              <Cylinder
                position={[x + 1.5, -3.8, 0]}
                args={[0.05, 0.05, 3, 8]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <meshStandardMaterial 
                  color={index < currentTime ? '#4ecdc4' : '#666666'}
                  emissive={index < currentTime ? '#2a6a6a' : '#000000'}
                  transparent
                  opacity={0.6}
                />
              </Cylinder>
            )}
            
            {/* 从3D节点到投影的连接线 */}
            <Line
              points={[
                new THREE.Vector3(x, 0, 0),
                new THREE.Vector3(x, -3.8, 0)
              ]}
              color={index <= currentTime ? '#4ecdc4' : '#666666'}
              lineWidth={2}
              transparent
              opacity={0.5}
              dashed
              dashSize={0.2}
              gapSize={0.1}
            />
            
            {/* 投影标签 */}
            <Text
              position={[x, -3.5, 0]}
              fontSize={0.3}
              color={index <= currentTime ? '#4ecdc4' : '#888888'}
              anchorX="center"
              anchorY="middle"
            >
              C_{index}
            </Text>
          </group>
        );
      })}

      {/* 投影平面标签 */}
      <Text
        position={[0, -3.2, -6]}
        fontSize={0.6}
        color="#4ecdc4"
        anchorX="center"
        anchorY="middle"
      >
        长期记忆投影平面
      </Text>
    </group>
  );
}

// 主3D场景组件
function Scene3D({ lstmData, currentTime, viewMode }) {
  const { camera } = useThree();
  
  useEffect(() => {
    // 根据视图模式调整相机位置
    if (viewMode === 'side') {
      camera.position.set(15, 5, 0);
    } else if (viewMode === 'top') {
      camera.position.set(0, 20, 0);
    } else {
      camera.position.set(8, 8, 8);
    }
  }, [viewMode, camera]);

  // 生成LSTM节点数据
  const lstmNodes = useMemo(() => {
    const sequence = lstmData.sequence || ['今天', '天气', '很', '好'];
    return sequence.map((token, index) => ({
      position: [(index - sequence.length / 2) * 4, 0, 0],
      timeStep: index,
      token: token,
      data: {
        scalars: {
          cellStateNorm: lstmData.states?.cellStateHistory?.[index] || Math.sin(index * 0.5 + currentTime * 0.1) * 0.5 + 0.5,
          hiddenStateNorm: lstmData.states?.hiddenStateHistory?.[index] || Math.cos(index * 0.3 + currentTime * 0.1) * 0.5 + 0.5
        },
        gates: {
          forget: lstmData.gates?.forgetHistory?.[index] || Math.sin(index * 0.7 + currentTime * 0.2) * 0.3 + 0.5,
          input: lstmData.gates?.inputHistory?.[index] || Math.cos(index * 0.4 + currentTime * 0.15) * 0.3 + 0.5,
          output: lstmData.gates?.outputHistory?.[index] || Math.sin(index * 0.6 + currentTime * 0.25) * 0.3 + 0.5
        }
      }
    }));
  }, [lstmData, currentTime]);

  return (
    <>
      {/* 光照系统 */}
      <ambientLight intensity={0.3} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={0.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[5, 5, 5]} intensity={0.6} color="#7877c6" />
      <pointLight position={[-5, 5, -5]} intensity={0.4} color="#4ecdc4" />
      <pointLight position={[0, -5, 0]} intensity={0.3} color="#ff6b6b" />



      {/* LSTM节点网络 */}
      {lstmNodes.map((node, index) => (
        <LSTMNode
          key={index}
          position={node.position}
          timeStep={node.timeStep}
          isActive={index === currentTime}
          data={node.data}
        />
      ))}

      {/* 时序连接线 - 粗化显示 */}
      {lstmNodes.map((node, index) => {
        if (index < lstmNodes.length - 1) {
          return (
            <group key={`conn-group-${index}`}>
              {/* 水平连接线 */}
              <Cylinder
                position={[
                  (node.position[0] + lstmNodes[index + 1].position[0]) / 2,
                  0,
                  0
                ]}
                args={[0.1, 0.1, 4, 8]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <meshStandardMaterial 
                  color={index < currentTime ? '#4ecdc4' : '#666666'}
                  emissive={index < currentTime ? '#2a6a6a' : '#000000'}
                  transparent
                  opacity={0.8}
                />
              </Cylinder>
              
              {/* 数据流动画 */}
              {index < currentTime && (
                <Sphere
                  position={[
                    node.position[0] + (lstmNodes[index + 1].position[0] - node.position[0]) * 
                    (Math.sin(Date.now() * 0.005 + index) * 0.5 + 0.5),
                    0.2,
                    0
                  ]}
                  args={[0.15]}
                >
                  <meshStandardMaterial 
                    color="#4ecdc4"
                    emissive="#4ecdc4"
                    emissiveIntensity={0.5}
                  />
                </Sphere>
              )}
            </group>
          );
        }
        return null;
      })}

      {/* 记忆投影系统 */}
      <MemoryProjection lstmNodes={lstmNodes} currentTime={currentTime} />

      {/* 输入序列标签 */}
      {lstmNodes.map((node, index) => (
        <Text
          key={`label-${index}`}
          position={[node.position[0], node.position[1] - 2, node.position[2]]}
          fontSize={0.4}
          color={index === currentTime ? '#4ecdc4' : '#cccccc'}
          anchorX="center"
          anchorY="middle"
        >
          {node.token}
        </Text>
      ))}

      {/* 坐标轴标签 */}
      <Text position={[12, 0, 0]} fontSize={0.5} color="#666666">时间轴 →</Text>
      <Text position={[0, 6, 0]} fontSize={0.5} color="#666666">↑ 激活值</Text>
      <Text position={[0, 0, 3]} fontSize={0.5} color="#666666">深度 ↗</Text>

      {/* 增强的相机控制 */}
      <OrbitControls 
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        maxPolarAngle={Math.PI * 0.9}
        minPolarAngle={Math.PI * 0.1}
        minDistance={8}
        maxDistance={50}
        autoRotate={false}
        autoRotateSpeed={0.5}
      />
    </>
  );
}

// 主组件
function LSTM3DScene({ data, state, onDataUpdate }) {
  const [currentTime, setCurrentTime] = useState(0);
  const [viewMode, setViewMode] = useState('perspective'); // perspective, side, top
  const [isPlaying, setIsPlaying] = useState(false);

  // 自动播放逻辑
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          const maxTime = (data.sequence?.length || 4) - 1;
          const next = prev >= maxTime ? 0 : prev + 1;
          // 自动播放时也要通知父组件更新时间步
          if (onDataUpdate) {
            onDataUpdate({
              type: 'updateTimeStep',
              payload: {
                sequence: data.sequence || ['今天', '天气', '很', '好'],
                timeStep: next
              }
            });
          }
          return next;
        });
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isPlaying, data.sequence, onDataUpdate]);

  const handleTimeChange = (time) => {
    setCurrentTime(time);
    // 通知父组件更新时间步
    if (onDataUpdate) {
      onDataUpdate({
        type: 'updateTimeStep',
        payload: {
          sequence: data.sequence || ['今天', '天气', '很', '好'],
          timeStep: time
        }
      });
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const resetAnimation = () => {
    setCurrentTime(0);
    setIsPlaying(false);
    // 重置时也要通知父组件更新时间步
    if (onDataUpdate) {
      onDataUpdate({
        type: 'updateTimeStep',
        payload: {
          sequence: data.sequence || ['今天', '天气', '很', '好'],
          timeStep: 0
        }
      });
    }
  };

  return (
    <Scene3DContainer>
      {/* 控制面板 */}
      <ControlPanel
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div style={{ color: 'white', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
          🎮 3D控制台
        </div>
        
        <div style={{ marginBottom: '1rem' }}>
          <ControlButton 
            active={isPlaying}
            onClick={togglePlay}
          >
            {isPlaying ? '⏸️ 暂停' : '▶️ 播放'}
          </ControlButton>
          <ControlButton onClick={resetAnimation}>
            🔄 重置
          </ControlButton>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
            数据集选择
          </div>
          <ControlButton onClick={() => onDataUpdate && onDataUpdate({type: 'loadDataset', payload: 'chinese'})}>
            中文
          </ControlButton>
          <ControlButton onClick={() => onDataUpdate && onDataUpdate({type: 'loadDataset', payload: 'english'})}>
            英文
          </ControlButton>
          <ControlButton onClick={() => onDataUpdate && onDataUpdate({type: 'loadDataset', payload: 'long_sequence'})}>
            长序列
          </ControlButton>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
            视角模式
          </div>
          <ControlButton 
            active={viewMode === 'perspective'}
            onClick={() => setViewMode('perspective')}
          >
            🎭 透视
          </ControlButton>
          <ControlButton 
            active={viewMode === 'side'}
            onClick={() => setViewMode('side')}
          >
            📐 侧视
          </ControlButton>
          <ControlButton 
            active={viewMode === 'top'}
            onClick={() => setViewMode('top')}
          >
            🔝 俯视
          </ControlButton>
        </div>

        <div>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
            时间步: {currentTime}
          </div>
          <input
            type="range"
            min="0"
            max={(data.sequence?.length || 4) - 1}
            value={currentTime}
            onChange={(e) => handleTimeChange(parseInt(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>
      </ControlPanel>

      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [8, 8, 8], fov: 60 }}
        style={{ width: '100%', height: '100%' }}
      >
        <Scene3D 
          lstmData={data} 
          currentTime={currentTime}
          viewMode={viewMode}
        />
      </Canvas>
    </Scene3DContainer>
  );
}

export default LSTM3DScene;
