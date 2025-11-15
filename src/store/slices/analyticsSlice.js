import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  dailyUsage: {},
  weeklyUsage: {},
  monthlyUsage: {},
  appBreakdown: {},
  categoryBreakdown: {},
  peakUsageTimes: [],
  insights: [],
  projections: {
    daily: 0,
    weekly: 0,
    monthly: 0,
    yearly: 0,
    lifetime: 0,
  },
  comparisons: {
    skillsCouldLearn: [],
    booksCouldRead: 0,
    coursesCouldComplete: 0,
  },
  lastSyncTime: null,
  dataPoints: [],
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    updateDailyUsage: (state, action) => {
      const {date, data} = action.payload;
      state.dailyUsage[date] = data;
    },
    updateWeeklyUsage: (state, action) => {
      const {week, data} = action.payload;
      state.weeklyUsage[week] = data;
    },
    updateMonthlyUsage: (state, action) => {
      const {month, data} = action.payload;
      state.monthlyUsage[month] = data;
    },
    updateAppBreakdown: (state, action) => {
      state.appBreakdown = action.payload;
    },
    updateCategoryBreakdown: (state, action) => {
      state.categoryBreakdown = action.payload;
    },
    updatePeakTimes: (state, action) => {
      state.peakUsageTimes = action.payload;
    },
    addInsight: (state, action) => {
      const insight = {
        ...action.payload,
        timestamp: new Date().toISOString(),
      };
      state.insights.unshift(insight);
      // Keep only last 50 insights
      state.insights = state.insights.slice(0, 50);
    },
    updateProjections: (state, action) => {
      state.projections = action.payload;
    },
    updateComparisons: (state, action) => {
      state.comparisons = action.payload;
    },
    addDataPoint: (state, action) => {
      state.dataPoints.push({
        ...action.payload,
        timestamp: new Date().toISOString(),
      });
      // Keep last 1000 data points
      if (state.dataPoints.length > 1000) {
        state.dataPoints = state.dataPoints.slice(-1000);
      }
    },
    syncComplete: state => {
      state.lastSyncTime = new Date().toISOString();
    },
    clearAnalytics: () => initialState,
  },
});

export const {
  updateDailyUsage,
  updateWeeklyUsage,
  updateMonthlyUsage,
  updateAppBreakdown,
  updateCategoryBreakdown,
  updatePeakTimes,
  addInsight,
  updateProjections,
  updateComparisons,
  addDataPoint,
  syncComplete,
  clearAnalytics,
} = analyticsSlice.actions;

export default analyticsSlice.reducer;
