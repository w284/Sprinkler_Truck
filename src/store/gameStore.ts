import { create } from 'zustand';

export interface Pedestrian {
  id: string;
  side: 'left' | 'right';
  z: number; // Position along the road
  x: number;
  hit: boolean;
}

interface GameState {
  // Game state
  isGameStarted: boolean;
  isGameOver: boolean;
  isPaused: boolean;

  // Sprayer controls
  isLeftSpraying: boolean;
  isRightSpraying: boolean;

  // Scoring
  score: number;
  strikes: number;
  comboTimer: number;
  isComboActive: boolean;
  scoreMultiplier: number;
  scoringPaused: boolean;
  scoringPausedUntil: number;

  // Difficulty
  gameSpeed: number;
  spawnRate: number;
  gameTime: number;

  // Entities
  pedestrians: Pedestrian[];
  nextPedestrianId: number;

  // Actions
  startGame: () => void;
  resetGame: () => void;
  setLeftSpraying: (spraying: boolean) => void;
  setRightSpraying: (spraying: boolean) => void;
  addScore: (points: number) => void;
  addStrike: () => void;
  updateComboTimer: (delta: number) => void;
  pauseScoring: () => void;
  updateGameTime: (delta: number) => void;
  updateDifficulty: () => void;
  addPedestrian: (pedestrian: Omit<Pedestrian, 'id'>) => void;
  removePedestrian: (id: string) => void;
  updatePedestrianPosition: (id: string, z: number) => void;
  markPedestrianHit: (id: string) => void;
}

const INITIAL_STATE = {
  isGameStarted: false,
  isGameOver: false,
  isPaused: false,
  isLeftSpraying: false,
  isRightSpraying: false,
  score: 0,
  strikes: 0,
  comboTimer: 0,
  isComboActive: false,
  scoreMultiplier: 1,
  scoringPaused: false,
  scoringPausedUntil: 0,
  gameSpeed: 10,
  spawnRate: 2.0,
  gameTime: 0,
  pedestrians: [],
  nextPedestrianId: 0,
};

export const useGameStore = create<GameState>((set, get) => ({
  ...INITIAL_STATE,

  startGame: () => set({ isGameStarted: true, isGameOver: false }),

  resetGame: () => set({ ...INITIAL_STATE, isGameStarted: false }),

  setLeftSpraying: (spraying: boolean) =>
    set({ isLeftSpraying: spraying, comboTimer: spraying ? get().comboTimer : 0 }),

  setRightSpraying: (spraying: boolean) =>
    set({ isRightSpraying: spraying, comboTimer: spraying ? get().comboTimer : 0 }),

  addScore: (points: number) => {
    const state = get();
    if (state.scoringPaused || state.isGameOver) return;

    const finalPoints = Math.floor(points * state.scoreMultiplier);
    set({ score: state.score + finalPoints });
  },

  addStrike: () => {
    const strikes = get().strikes + 1;
    set({ strikes });

    if (strikes >= 3) {
      set({ isGameOver: true });
    }

    // Pause scoring for 2 seconds
    get().pauseScoring();
  },

  updateComboTimer: (delta: number) => {
    const state = get();
    if (!state.isLeftSpraying && !state.isRightSpraying) {
      set({ comboTimer: 0, isComboActive: false, scoreMultiplier: 1 });
      return;
    }

    const newTimer = state.comboTimer + delta;
    const wasComboActive = state.isComboActive;

    // Activate combo after 3 seconds
    if (newTimer >= 3.0 && !wasComboActive) {
      set({
        comboTimer: newTimer,
        isComboActive: true,
        scoreMultiplier: 2,
      });
    } else {
      set({ comboTimer: newTimer });
    }
  },

  pauseScoring: () => {
    const currentTime = Date.now();
    set({
      scoringPaused: true,
      scoringPausedUntil: currentTime + 2000,
      comboTimer: 0,
      isComboActive: false,
      scoreMultiplier: 1,
    });

    // Resume scoring after 2 seconds
    setTimeout(() => {
      const state = get();
      if (Date.now() >= state.scoringPausedUntil) {
        set({ scoringPaused: false });
      }
    }, 2000);
  },

  updateGameTime: (delta: number) => {
    set({ gameTime: get().gameTime + delta });
  },

  updateDifficulty: () => {
    const state = get();
    const timeInSeconds = state.gameTime;

    // Increase speed by 5% every 10 seconds
    const speedMultiplier = Math.pow(1.05, Math.floor(timeInSeconds / 10));
    const newSpeed = 10 * speedMultiplier;

    // Reduce spawn rate from 2.0s to 0.8s over time
    const spawnProgress = Math.min(timeInSeconds / 60, 1); // Over 60 seconds
    const newSpawnRate = 2.0 - (2.0 - 0.8) * spawnProgress;

    set({
      gameSpeed: newSpeed,
      spawnRate: newSpawnRate,
    });
  },

  addPedestrian: (pedestrian) => {
    const state = get();
    const newPedestrian: Pedestrian = {
      ...pedestrian,
      id: `ped-${state.nextPedestrianId}`,
    };

    set({
      pedestrians: [...state.pedestrians, newPedestrian],
      nextPedestrianId: state.nextPedestrianId + 1,
    });
  },

  removePedestrian: (id: string) => {
    set({
      pedestrians: get().pedestrians.filter((p) => p.id !== id),
    });
  },

  updatePedestrianPosition: (id: string, z: number) => {
    set({
      pedestrians: get().pedestrians.map((p) =>
        p.id === id ? { ...p, z } : p
      ),
    });
  },

  markPedestrianHit: (id: string) => {
    set({
      pedestrians: get().pedestrians.map((p) =>
        p.id === id ? { ...p, hit: true } : p
      ),
    });
  },
}));
