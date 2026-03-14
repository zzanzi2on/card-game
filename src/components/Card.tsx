import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface CardProps {
  id: number;
  value: string;
  icon: LucideIcon;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
  size: number;
}

export const Card: React.FC<CardProps> = ({
  value,
  icon: Icon,
  isFlipped,
  isMatched,
  onClick,
  size
}) => {
  return (
    <motion.div
      className="relative perspective-1000 cursor-pointer"
      style={{ width: size, height: size }}
      onClick={!isMatched && !isFlipped ? onClick : undefined}
      whileHover={!isMatched && !isFlipped ? { scale: 1.05, y: -2 } : {}}
      whileTap={!isMatched && !isFlipped ? { scale: 0.95 } : {}}
    >
      <motion.div
        className="w-full h-full relative transition-all duration-500 preserve-3d"
        animate={{ rotateY: isFlipped || isMatched ? 180 : 0 }}
      >
        {/* Front Side (Hidden) */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-white border border-slate-100 rounded-2xl flex items-center justify-center shadow-lg overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white to-indigo-50/30" />
          <div className="relative w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-50">
            <span className="text-indigo-400 font-black text-xl">?</span>
          </div>
          <div className="absolute -bottom-2 -right-2 opacity-[0.03] rotate-12">
            <Icon size={size * 0.6} />
          </div>
        </div>

        {/* Back Side (Revealed) */}
        <div 
          className={`absolute inset-0 w-full h-full backface-hidden rotate-y-180 border-2 rounded-2xl flex items-center justify-center shadow-2xl
            ${isMatched 
              ? 'bg-white border-emerald-400 text-emerald-400 shadow-emerald-100/50' 
              : 'bg-white border-indigo-400 text-indigo-500 shadow-indigo-100/50'}
          `}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: (isFlipped || isMatched) ? 1 : 0 }}
            transition={{ type: 'spring', damping: 12, delay: 0.1 }}
            className="drop-shadow-sm"
          >
            <Icon size={size * 0.6} strokeWidth={2.5} />
          </motion.div>
          
          {isMatched && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-emerald-400/5 rounded-2xl animate-pulse"
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
