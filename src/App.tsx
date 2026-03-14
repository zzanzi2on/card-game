import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Trophy, 
  Play, 
  User as UserIcon, 
  ChevronRight, 
  Sparkles,
  Zap,
  Brain,
  Crown,
  RotateCcw,
  Home
} from 'lucide-react';
import { GameBoard } from './components/GameBoard';
import { Leaderboard } from './components/Leaderboard';
import { Difficulty, Score } from './types';

type GameState = 'login' | 'difficulty' | 'playing' | 'result';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('login');
  const [userName, setUserName] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner');
  const [lastScore, setLastScore] = useState<number | null>(null);
  const [scores, setScores] = useState<Score[]>([]);

  // Load scores from localStorage
  useEffect(() => {
    const savedScores = localStorage.getItem('memory-game-scores');
    if (savedScores) {
      try {
        setScores(JSON.parse(savedScores));
      } catch (e) {
        console.error("Failed to parse scores", e);
      }
    }
  }, []);

  const saveScore = (flips: number) => {
    const newScore: Score = {
      name: userName,
      flips,
      difficulty,
      date: new Date().toISOString()
    };
    const updatedScores = [...scores, newScore];
    setScores(updatedScores);
    localStorage.setItem('memory-game-scores', JSON.stringify(updatedScores));
  };

  const handleStartGame = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim()) {
      setGameState('difficulty');
    }
  };

  const selectDifficulty = (diff: Difficulty) => {
    setDifficulty(diff);
    setGameState('playing');
  };

  const onGameComplete = (flips: number) => {
    setLastScore(flips);
    saveScore(flips);
    setGameState('result');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100 overflow-x-hidden">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-indigo-50/60 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-rose-50/60 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-amber-50/60 blur-[80px] rounded-full" />
      </div>
      
      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {/* LOGIN STATE */}
          {gameState === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md"
            >
              <div className="text-center mb-10">
                <motion.div 
                  initial={{ rotate: -10, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', damping: 12 }}
                  className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[2rem] mx-auto mb-6 flex items-center justify-center shadow-xl shadow-indigo-200"
                >
                  <Gamepad2 size={40} className="text-white" />
                </motion.div>
                <h1 className="text-4xl font-black tracking-tight mb-2 text-slate-900">
                  Card Match Master
                </h1>
                <p className="text-slate-500 font-medium text-sm">Train your memory with fun</p>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
                <form onSubmit={handleStartGame} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Player Name</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
                        <UserIcon size={18} />
                      </div>
                      <input
                        type="text"
                        required
                        placeholder="Who is playing?"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all text-lg font-semibold"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2 group"
                  >
                    START GAME
                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {/* DIFFICULTY SELECTION */}
          {gameState === 'difficulty' && (
            <motion.div
              key="difficulty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full max-w-5xl"
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl font-black text-slate-900 mb-3">Choose Your Level</h2>
                <p className="text-slate-500 font-medium">Hello {userName}, select a grid size to begin.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { id: 'beginner', label: 'Beginner', size: '3x3', icon: Zap, color: 'text-sky-500', bg: 'bg-sky-50', border: 'border-sky-100', hover: 'hover:border-sky-300' },
                  { id: 'intermediate', label: 'Intermediate', size: '5x5', icon: Brain, color: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100', hover: 'hover:border-indigo-300' },
                  { id: 'advanced', label: 'Advanced', size: '7x7', icon: Crown, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-100', hover: 'hover:border-rose-300' }
                ].map((diff) => (
                  <motion.button
                    key={diff.id}
                    whileHover={{ y: -10, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => selectDifficulty(diff.id as Difficulty)}
                    className={`flex flex-col items-center p-10 rounded-[3rem] border-2 ${diff.border} ${diff.bg} ${diff.hover} bg-white shadow-xl shadow-slate-200/50 transition-all group`}
                  >
                    <div className={`p-5 rounded-3xl bg-white shadow-md mb-6 ${diff.color} group-hover:scale-110 transition-transform`}>
                      <diff.icon size={36} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">{diff.size} GRID</span>
                    <h3 className="text-2xl font-black text-slate-800 mb-4">{diff.label}</h3>
                    <div className="px-6 py-2 bg-white rounded-full text-xs font-bold text-slate-500 shadow-sm border border-slate-100">
                      Select Mode
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* PLAYING STATE */}
          {gameState === 'playing' && (
            <motion.div
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <GameBoard
                difficulty={difficulty}
                userName={userName}
                onGameComplete={onGameComplete}
                onBackToMenu={() => setGameState('difficulty')}
              />
            </motion.div>
          )}

          {/* RESULT STATE */}
          {gameState === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-5xl flex flex-col lg:flex-row gap-10 items-stretch justify-center"
            >
              <div className="flex-1 bg-white p-12 rounded-[3.5rem] shadow-2xl shadow-slate-200/60 border border-slate-100 text-center flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: [0, 15, -15, 0] }}
                  transition={{ 
                    scale: { type: 'spring', duration: 1.2 },
                    rotate: { type: 'tween', duration: 1.2, ease: "easeInOut" }
                  }}
                  className="w-28 h-28 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full mb-8 flex items-center justify-center shadow-xl shadow-amber-100"
                >
                  <Trophy size={56} className="text-white" />
                </motion.div>
                
                <h2 className="text-4xl font-black text-slate-900 mb-2">VICTORY!</h2>
                <p className="text-slate-500 font-medium mb-10">You've cleared the board, {userName}!</p>
                
                <div className="grid grid-cols-2 gap-6 w-full mb-12">
                  <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Total Flips</span>
                    <span className="text-4xl font-black text-indigo-600">{lastScore}</span>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Difficulty</span>
                    <span className="text-xl font-bold text-slate-700 capitalize">{difficulty}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full">
                  <button
                    onClick={() => setGameState('playing')}
                    className="flex-1 bg-indigo-600 text-white font-bold py-4 rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2"
                  >
                    <RotateCcw size={18} />
                    PLAY AGAIN
                  </button>
                  <button
                    onClick={() => setGameState('difficulty')}
                    className="flex-1 bg-slate-100 text-slate-600 font-bold py-4 rounded-2xl hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                  >
                    <Home size={18} />
                    MENU
                  </button>
                </div>
              </div>

              <div className="w-full lg:w-[400px]">
                <Leaderboard scores={scores} currentDifficulty={difficulty} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
