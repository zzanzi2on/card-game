import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Home, ChevronRight, User as UserIcon, X } from 'lucide-react';
import { Card } from './Card';
import { CardData, Difficulty, USER_REQUESTED_CONFIG } from '../types';
import { ICON_LIST } from '../icons';

interface GameBoardProps {
  difficulty: Difficulty;
  userName: string;
  onGameComplete: (flips: number) => void;
  onBackToMenu: () => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  difficulty,
  userName,
  onGameComplete,
  onBackToMenu
}) => {
  const config = USER_REQUESTED_CONFIG[difficulty];
  const [cards, setCards] = useState<CardData[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [flips, setFlips] = useState(0);
  const [matchedCount, setMatchedCount] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    initializeGame();
  }, [difficulty]);

  const initializeGame = () => {
    const totalSlots = config.rows * config.cols;
    const pairsNeeded = config.pairs;
    
    // Select random icons for pairs
    const shuffledIcons = [...ICON_LIST].sort(() => Math.random() - 0.5);
    const selectedIcons = shuffledIcons.slice(0, pairsNeeded);
    
    // Create pairs
    let gameCards: Partial<CardData>[] = [];
    selectedIcons.forEach((icon, index) => {
      const value = `icon-${index}`;
      gameCards.push({ value, isFlipped: false, isMatched: false });
      gameCards.push({ value, isFlipped: false, isMatched: false });
    });

    // Add empty slots if needed (for odd grids like 5x5)
    while (gameCards.length < totalSlots) {
      gameCards.push({ value: 'empty', isFlipped: false, isMatched: true }); // Empty slots are "pre-matched"
    }

    // Shuffle cards
    const finalCards = gameCards
      .sort(() => Math.random() - 0.5)
      .map((card, index) => ({ ...card, id: index } as CardData));

    setCards(finalCards);
    setFlippedIndices([]);
    setFlips(0);
    setMatchedCount(0);
    setIsProcessing(false);
  };

  const handleCardClick = (index: number) => {
    if (isProcessing || flippedIndices.includes(index) || cards[index].isMatched) return;

    const newFlippedIndices = [...flippedIndices, index];
    setFlippedIndices(newFlippedIndices);

    if (newFlippedIndices.length === 2) {
      setFlips(prev => prev + 1);
      setIsProcessing(true);

      const [firstIndex, secondIndex] = newFlippedIndices;
      if (cards[firstIndex].value === cards[secondIndex].value) {
        // Match found
        setTimeout(() => {
          setCards(prev => prev.map((card, i) => 
            (i === firstIndex || i === secondIndex) ? { ...card, isMatched: true } : card
          ));
          setFlippedIndices([]);
          setMatchedCount(prev => prev + 1);
          setIsProcessing(false);
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setFlippedIndices([]);
          setIsProcessing(false);
        }, 1000);
      }
    }
  };

  useEffect(() => {
    if (matchedCount === config.pairs && config.pairs > 0) {
      setTimeout(() => {
        onGameComplete(flips);
      }, 1000);
    }
  }, [matchedCount, config.pairs, flips, onGameComplete]);

  // Calculate card size based on grid and viewport
  const [viewportSize, setViewportSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => setViewportSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const gap = config.cols > 10 ? 4 : config.cols > 5 ? 8 : 12;
  const padding = 100; // Total horizontal padding/margin
  const hudHeight = 250; // Estimated height of HUD and vertical margins

  const availableWidth = Math.min(viewportSize.width - padding, 1000);
  const availableHeight = viewportSize.height - hudHeight;

  const sizeFromWidth = (availableWidth - (config.cols - 1) * gap) / config.cols;
  const sizeFromHeight = (availableHeight - (config.rows - 1) * gap) / config.rows;

  const cardSize = Math.max(Math.min(sizeFromWidth, sizeFromHeight), 30); // Minimum 30px
  const boardWidth = cardSize * config.cols + (config.cols - 1) * gap;

  return (
    <div className="flex flex-col items-center w-full max-w-6xl mx-auto p-4 h-screen overflow-hidden">
      {/* HUD */}
      <div className="w-full flex justify-between items-center mb-6 bg-white/80 p-5 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
            <UserIcon size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] text-slate-400 uppercase tracking-[0.2em] font-black">Player</span>
            <span className="text-base font-black text-slate-800">{userName}</span>
          </div>
        </div>
        
        <div className="flex gap-8">
          <div className="flex flex-col items-center">
            <span className="text-[9px] text-slate-400 uppercase tracking-[0.2em] font-black">Flips</span>
            <span className="text-2xl font-black text-indigo-600">{flips}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[9px] text-slate-400 uppercase tracking-[0.2em] font-black">Progress</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-slate-800">{matchedCount}</span>
              <span className="text-xs font-bold text-slate-300">/ {config.pairs}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={initializeGame}
            className="w-10 h-10 flex items-center justify-center bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-2xl transition-all border border-slate-100 shadow-sm"
            title="Restart"
          >
            <RotateCcw size={18} />
          </button>
          <button 
            onClick={onBackToMenu}
            className="w-10 h-10 flex items-center justify-center bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-2xl transition-all border border-slate-100 shadow-sm"
            title="Main Menu"
          >
            <Home size={18} />
          </button>
        </div>
      </div>

      {/* Grid Container */}
      <div 
        className="relative p-4 bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100 flex items-center justify-center overflow-hidden"
        style={{ width: boardWidth + 40 }}
      >
        <div 
          className="grid mx-auto"
          style={{ 
            gridTemplateColumns: `repeat(${config.cols}, minmax(0, 1fr))`,
            gap: `${gap}px`,
            width: boardWidth,
          }}
        >
          {cards.map((card, index) => {
            const iconIndex = parseInt(card.value.split('-')[1]);
            const Icon = isNaN(iconIndex) ? X : ICON_LIST[iconIndex];
            
            return (
              <Card
                key={card.id}
                id={card.id}
                value={card.value}
                icon={Icon}
                isFlipped={flippedIndices.includes(index)}
                isMatched={card.isMatched && card.value !== 'empty'}
                onClick={() => handleCardClick(index)}
                size={cardSize}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
