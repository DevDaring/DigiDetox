import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  completedLevels: [],
  completedWorlds: [],
  achievements: [],
  badges: [],
  totalScore: 0,
  highScore: 0,
  totalPlayTime: 0,
  puzzlesSolved: 0,
  dilemmasCompleted: 0,
  streakRecord: 0,
  dailyStreak: 0,
  lastPlayDate: null,
  unlockedContent: [],
};

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    completeLevel: (state, action) => {
      const levelId = action.payload;
      if (!state.completedLevels.includes(levelId)) {
        state.completedLevels.push(levelId);
      }
    },
    completeWorld: (state, action) => {
      const worldId = action.payload;
      if (!state.completedWorlds.includes(worldId)) {
        state.completedWorlds.push(worldId);
      }
    },
    unlockAchievement: (state, action) => {
      const achievement = action.payload;
      if (!state.achievements.find(a => a.id === achievement.id)) {
        state.achievements.push({
          ...achievement,
          unlockedAt: new Date().toISOString(),
        });
      }
    },
    awardBadge: (state, action) => {
      const badge = action.payload;
      if (!state.badges.find(b => b.id === badge.id)) {
        state.badges.push({
          ...badge,
          earnedAt: new Date().toISOString(),
        });
      }
    },
    updateTotalScore: (state, action) => {
      state.totalScore += action.payload;
      if (state.totalScore > state.highScore) {
        state.highScore = state.totalScore;
      }
    },
    incrementPuzzlesSolved: state => {
      state.puzzlesSolved += 1;
    },
    incrementDilemmasCompleted: state => {
      state.dilemmasCompleted += 1;
    },
    updateStreak: (state, action) => {
      const currentStreak = action.payload;
      if (currentStreak > state.streakRecord) {
        state.streakRecord = currentStreak;
      }
    },
    updateDailyStreak: state => {
      const today = new Date().toDateString();
      const lastPlay = state.lastPlayDate
        ? new Date(state.lastPlayDate).toDateString()
        : null;

      if (lastPlay === today) {
        // Already played today
        return;
      }

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toDateString();

      if (lastPlay === yesterdayStr) {
        // Consecutive day
        state.dailyStreak += 1;
      } else if (lastPlay !== today) {
        // Streak broken
        state.dailyStreak = 1;
      }

      state.lastPlayDate = new Date().toISOString();
    },
    addPlayTime: (state, action) => {
      state.totalPlayTime += action.payload;
    },
    unlockContent: (state, action) => {
      const contentId = action.payload;
      if (!state.unlockedContent.includes(contentId)) {
        state.unlockedContent.push(contentId);
      }
    },
    resetProgress: () => initialState,
  },
});

export const {
  completeLevel,
  completeWorld,
  unlockAchievement,
  awardBadge,
  updateTotalScore,
  incrementPuzzlesSolved,
  incrementDilemmasCompleted,
  updateStreak,
  updateDailyStreak,
  addPlayTime,
  unlockContent,
  resetProgress,
} = progressSlice.actions;

export default progressSlice.reducer;
