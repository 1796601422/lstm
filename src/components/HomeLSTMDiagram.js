import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
// 导入图片
import image1 from '../image/215eecaffa42face492ccda54a0e2af7_720.png';
import image2 from '../image/23d5ae53bfc720d6a40efb30ac855da9_720.png';
import image3 from '../image/3babf7ba8b908b135608002fe32fa190.png';
import image4 from '../image/d17bd4984d9f8c46d7caa9b643195c74_720.png';

const DiagramContainer = styled(motion.div)`
  position: relative;
  width: 100%;
  height: 550px;
  max-width: 800px;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 30% 20%, rgba(102, 126, 234, 0.1) 0%, transparent 50%);
    pointer-events: none;
  }
  
  @media (max-width: 768px) {
    height: 450px;
    max-width: 100%;
  }
`;

const DiagramTitle = styled(motion.h3)`
  position: absolute;
  top: 1.5rem;
  left: 0;
  right: 0;
  color: white;
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  z-index: 10;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
    top: 1rem;
  }
`;

const CarouselArea = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  padding: 4rem 2rem 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  
  @media (max-width: 768px) {
    padding: 3rem 1rem 1.5rem;
  }
`;

const ImageCard = styled(motion.div)`
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1rem;
  
  @media (max-width: 768px) {
    padding: 0.5rem;
  }
`;

const ImageContainer = styled.div`
  width: 100%;
  max-width: 600px;
  height: auto;
  margin-bottom: 1.5rem;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  border: 2px solid rgba(255, 255, 255, 0.2);
  
  @media (max-width: 768px) {
    max-width: 100%;
    margin-bottom: 1rem;
  }
`;

const CarouselImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  object-fit: contain;
  background: rgba(255, 255, 255, 0.05);
`;

const ImageTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.8rem;
  color: white;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  background: ${props => props.$gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
    margin-bottom: 0.6rem;
  }
`;

const ImageDescription = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
  max-width: 90%;
  
  @media (max-width: 768px) {
    font-size: 0.9rem;
    line-height: 1.5;
  }
`;

const CarouselIndicators = styled.div`
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.4rem;
  z-index: 10;
  
  @media (max-width: 768px) {
    bottom: 1.5rem;
    gap: 0.3rem;
  }
`;

const Indicator = styled(motion.div)`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => props.$active ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.3)'};
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.7);
    transform: scale(1.2);
  }
  
  @media (max-width: 768px) {
    width: 6px;
    height: 6px;
  }
`;

const NavButton = styled(motion.button)`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 1rem;
  cursor: pointer;
  backdrop-filter: blur(10px);
  z-index: 10;
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.5);
  }
  
  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
  
  @media (max-width: 768px) {
    width: 25px;
    height: 25px;
    font-size: 0.8rem;
  }
`;

const PrevButton = styled(NavButton)`
  left: 0.5rem;
`;

const NextButton = styled(NavButton)`
  right: 0.5rem;
`;

// 轮播图动画配置
const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.8
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? 300 : -300,
    opacity: 0,
    scale: 0.8
  })
};



// LSTM应用示例数据
const lstmImages = [
  {
    id: 'image1',
    src: image1,
    title: '智能出行规划',
    description: '基于历史通勤数据的智能路线推荐',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    chatBubble: '💡 根据过去一个月通勤记录，来规划今日出行'
  },
  {
    id: 'image2',
    src: image2,
    title: '学习记录分析',
    description: '基于历史学习记录来规划复习路线',
    gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    chatBubble: '📚 分析你的学习习惯，制定个性化复习计划'
  },
  {
    id: 'image3',
    src: image3,
    title: '跟踪购买记录',
    description: '基于往期购买记录来预测',
    gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    chatBubble: '🛒 智能分析购买偏好，推荐你可能需要的商品'
  },
  {
    id: 'image4',
    src: image4,
    title: '睡眠监测',
    description: '基于夜晚睡眠时间来分析睡眠质量',
    gradient: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
    chatBubble: '😴 监测睡眠模式，提供个性化睡眠建议'
  }
];

function HomeLSTMDiagram({ onImageChange }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // 通知父组件轮播图变化
  useEffect(() => {
    if (onImageChange) {
      onImageChange(lstmImages[currentImageIndex]);
    }
  }, [currentImageIndex, onImageChange]);

  const goToNext = () => {
    if (currentImageIndex < lstmImages.length - 1) {
      setDirection(1);
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  const goToPrevious = () => {
    if (currentImageIndex > 0) {
      setDirection(-1);
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  const goToSlide = (index) => {
    setDirection(index > currentImageIndex ? 1 : -1);
    setCurrentImageIndex(index);
  };

  const currentImage = lstmImages[currentImageIndex];

  return (
    <DiagramContainer
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
    >
      <DiagramTitle
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        🌟 LSTM 应用示例
      </DiagramTitle>

      <CarouselArea>
        <ImageCard
          key={currentImageIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
            transition={{ 
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
            scale: { duration: 0.3 }
          }}
        >
          <ImageContainer>
            <CarouselImage
              src={currentImage.src}
              alt={currentImage.title}
              loading="lazy"
            />
          </ImageContainer>
          
          <ImageTitle $gradient={currentImage.gradient}>
            {currentImage.title}
          </ImageTitle>
          
          <ImageDescription>
            {currentImage.description}
          </ImageDescription>
        </ImageCard>

        {/* 导航按钮 */}
        <PrevButton
          onClick={goToPrevious}
          disabled={currentImageIndex === 0}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          ‹
        </PrevButton>
        
        <NextButton
          onClick={goToNext}
          disabled={currentImageIndex === lstmImages.length - 1}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          ›
        </NextButton>

        {/* 指示器 */}
        <CarouselIndicators>
          {lstmImages.map((_, index) => (
            <Indicator
              key={index}
              $active={index === currentImageIndex}
              onClick={() => goToSlide(index)}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </CarouselIndicators>



        {/* 装饰性粒子 */}
        {Array.from({ length: 8 }, (_, i) => (
          <motion.div
            key={`particle-${i}`}
            style={{
              position: 'absolute',
              width: '2px',
              height: '2px',
              background: 'rgba(255, 255, 255, 0.6)',
              borderRadius: '50%',
              left: `${15 + i * 10}%`,
              top: `${20 + (i % 3) * 25}%`,
              pointerEvents: 'none'
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 1, 0.3],
              scale: [0.5, 1.2, 0.5]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut"
            }}
          />
        ))}
      </CarouselArea>
    </DiagramContainer>
  );
}

export default HomeLSTMDiagram;