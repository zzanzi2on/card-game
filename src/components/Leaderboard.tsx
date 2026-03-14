import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Medal, User, Hash } from 'lucide-react';
import { Score, Difficulty } from '../types';

interface LeaderboardProps {
  scores: Score[];
  currentDifficulty: Difficulty;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ scores, currentDifficulty }) => {
  const filteredScores = scores
    .filter(s => s.difficulty === currentDifficulty)
    .sort((a, b) => a.flips - b.flips)
    .slice(0, 10);

  return (
    <div className="w-full bg-white rounded-[3rem] border border-slate-100 p-8 shadow-2xl shadow-slate-200/50">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600">
          <Trophy size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-800">Hall of Fame</h2>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{currentDifficulty} Mode</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-12 px-4 py-2 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">
          <div className="col-span-2">#</div>
          <div className="col-span-7">Player</div>
          <div className="col-span-3 text-right">Flips</div>
        </div>

        {filteredScores.length === 0 ? (
          <div className="text-center py-12 text-slate-300 italic font-medium">
            No legends yet...
          </div>
        ) : (
          filteredScores.map((score, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`grid grid-cols-12 items-center px-5 py-4 rounded-2xl border transition-all ${
                index === 0 
                  ? 'bg-amber-50 border-amber-100 text-amber-700 shadow-sm' 
                  : index === 1
                  ? 'bg-slate-50 border-slate-100 text-slate-600'
                  : index === 2
                  ? 'bg-orange-50 border-orange-100 text-orange-700'
                  : 'bg-white border-slate-50 text-slate-500'
              }`}
            >
              <div className="col-span-2 font-black text-sm">
                {index === 0 ? <Medal size={20} /> : index + 1}
              </div>
              <div className="col-span-7 font-bold truncate pr-2">
                {score.name}
              </div>
              <div className="col-span-3 text-right font-black font-mono">
                {score.flips}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
