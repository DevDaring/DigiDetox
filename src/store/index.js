import {configureStore} from '@reduxjs/toolkit';
import gameReducer from './slices/gameSlice';
import userReducer from './slices/userSlice';
import progressReducer from './slices/progressSlice';
import analyticsReducer from './slices/analyticsSlice';
import storyReducer from './slices/storySlice';

export const store = configureStore({
  reducer: {
    game: gameReducer,
    user: userReducer,
    progress: progressReducer,
    analytics: analyticsReducer,
    story: storyReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
