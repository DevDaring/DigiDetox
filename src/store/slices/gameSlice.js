import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  currentLevel: 1,
  currentWorld: 1,
  score: 0,
  lives: 3,
  streak: 0,
  multiplier: 1,
  powerUps: [],
  isPaused: false,
  isGameActive: false,
  difficulty: 'normal',
  timeRemaining: 0,
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    startGame: state => {
      state.isGameActive = true;
      state.isPaused = false;
    },
    pauseGame: state => {
      state.isPaused = true;
    },
    resumeGame: state => {
      state.isPaused = false;
    },
    endGame: state => {
      state.isGameActive = false;
      state.isPaused = false;
    },
    incrementScore: (state, action) => {
      const points = action.payload || 10;
      state.score += points * state.multiplier;
    },
    incrementStreak: state => {
      state.streak += 1;
      // Increase multiplier every 5 streak
      if (state.streak % 5 === 0) {
        state.multiplier = Math.min(state.multiplier + 0.5, 5);
      }
    },
    resetStreak: state => {
      state.streak = 0;
      state.multiplier = 1;
    },
    loseLife: state => {
      state.lives = Math.max(0, state.lives - 1);
      state.streak = 0;
      state.multiplier = 1;
    },
    gainLife: state => {
      state.lives = Math.min(5, state.lives + 1);
    },
    addPowerUp: (state, action) => {
      state.powerUps.push(action.payload);
    },
    usePowerUp: (state, action) => {
      state.powerUps = state.powerUps.filter(
        powerUp => powerUp.id !== action.payload,
      );
    },
    setLevel: (state, action) => {
      state.currentLevel = action.payload;
    },
    setWorld: (state, action) => {
      state.currentWorld = action.payload;
    },
    nextLevel: state => {
      state.currentLevel += 1;
    },
    setDifficulty: (state, action) => {
      state.difficulty = action.payload;
    },
    setTimeRemaining: (state, action) => {
      state.timeRemaining = action.payload;
    },
    decrementTime: state => {
      state.timeRemaining = Math.max(0, state.timeRemaining - 1);
    },
    resetGame: () => initialState,
  },
});

export const {
  startGame,
  pauseGame,
  resumeGame,
  endGame,
  incrementScore,
  incrementStreak,
  resetStreak,
  loseLife,
  gainLife,
  addPowerUp,
  usePowerUp,
  setLevel,
  setWorld,
  nextLevel,
  setDifficulty,
  setTimeRemaining,
  decrementTime,
  resetGame,
} = gameSlice.actions;

export default gameSlice.reducer;
