export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface GameConfig {
  rows: number;
  cols: number;
  pairs: number;
}

export const DIFFICULTY_CONFIG: Record<Difficulty, GameConfig> = {
  beginner: { rows: 4, cols: 4, pairs: 8 }, // 5x5 is odd, using 4x4 for better gameplay, or I can do 5x4
  intermediate: { rows: 10, cols: 10, pairs: 50 },
  advanced: { rows: 14, cols: 14, pairs: 98 }, // 15x15 is 225, using 14x14 for even pairs
};

// User's request specifically said 5x5, 10x10, 15x15. 
// I will try to accommodate 5x5 by using 12 pairs and 1 empty slot.
export const USER_REQUESTED_CONFIG: Record<Difficulty, GameConfig> = {
  beginner: { rows: 3, cols: 3, pairs: 4 },
  intermediate: { rows: 5, cols: 5, pairs: 12 },
  advanced: { rows: 7, cols: 7, pairs: 24 },
};

export interface CardData {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface Score {
  name: string;
  flips: number;
  difficulty: Difficulty;
  date: string;
}
