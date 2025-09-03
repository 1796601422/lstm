import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const GameContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 500px;
`;

const GameBoard = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 100px);
  gap: 15px;
  margin: 30px 0;
`;

const MemoryCard = styled(motion.div)`
  width: 100px;
  height: 100px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  cursor: pointer;
  background: ${props => props.$flipped 
    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    : '#f0f0f0'
  };
  color: ${props => props.$flipped ? 'white' : 'transparent'};
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  
  &:hover {
    transform: translateY(-2px);
  }
`;

const ScoreBoard = styled.div`
  display: flex;
  gap: 30px;
  margin-bottom: 20px;
  font-size: 18px;
  font-weight: bold;
  color: #333;
`;

const GameButton = styled(motion.button)`
  padding: 12px 30px;
  background: linear-gradient(45deg, #667eea, #764ba2);
  color: white;
  border: none;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  margin: 10px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  }
`;

const symbols = ['🧠', '🚪', '📥', '📤', '🔄', '💭', '⚡', '🎯'];

function MemoryGame({ onStatsUpdate }) {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  const initializeGame = () => {
    const shuffledCards = [...symbols, ...symbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol, index) => ({
        id: index,
        symbol,
        flipped: false,
        matched: false
      }));
    
    setCards(shuffledCards);
    setFlippedCards([]);
    setMatchedCards([]);
    setScore(0);
    setMoves(0);
    setGameStarted(true);
  };

  const handleCardClick = (cardId) => {
    if (flippedCards.length === 2) return;
    if (flippedCards.includes(cardId)) return;
    if (matchedCards.includes(cardId)) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMoves(moves + 1);
      const [firstCard, secondCard] = newFlippedCards;
      const firstSymbol = cards.find(card => card.id === firstCard)?.symbol;
      const secondSymbol = cards.find(card => card.id === secondCard)?.symbol;

      if (firstSymbol === secondSymbol) {
        setMatchedCards([...matchedCards, firstCard, secondCard]);
        setScore(score + 10);
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  useEffect(() => {
    if (matchedCards.length === cards.length && cards.length > 0) {
      onStatsUpdate({ 
        score: score, 
        experience: score / 10,
        achievements: 1 
      });
      alert(`🎉 恭喜完成！得分：${score}，移动次数：${moves}`);
    }
  }, [matchedCards, cards.length, score, moves, onStatsUpdate]);

  return (
    <GameContainer>
      <h3 style={{ color: '#333', marginBottom: '20px' }}>
        🧠 LSTM记忆挑战
      </h3>
      
      {gameStarted ? (
        <>
          <ScoreBoard>
            <div>得分: {score}</div>
            <div>移动: {moves}</div>
            <div>匹配: {matchedCards.length / 2}/{symbols.length}</div>
          </ScoreBoard>

          <GameBoard>
            {cards.map((card) => (
              <MemoryCard
                key={card.id}
                $flipped={flippedCards.includes(card.id) || matchedCards.includes(card.id)}
                onClick={() => handleCardClick(card.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  rotateY: flippedCards.includes(card.id) || matchedCards.includes(card.id) ? 180 : 0
                }}
                transition={{ duration: 0.3 }}
              >
                {flippedCards.includes(card.id) || matchedCards.includes(card.id) ? card.symbol : '?'}
              </MemoryCard>
            ))}
          </GameBoard>

          <GameButton
            onClick={initializeGame}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🔄 重新开始
          </GameButton>
        </>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#666', marginBottom: '30px', lineHeight: '1.6' }}>
            翻开卡片找到相同的LSTM组件配对！<br/>
            这个游戏可以训练你的记忆能力，就像LSTM的记忆机制一样。
          </p>
          <GameButton
            onClick={initializeGame}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🚀 开始游戏
          </GameButton>
        </div>
      )}
    </GameContainer>
  );
}

export default MemoryGame;
