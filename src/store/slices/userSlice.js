import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  profile: {
    name: '',
    avatar: null,
    joinDate: null,
  },
  preferences: {
    soundEnabled: true,
    musicEnabled: true,
    notificationsEnabled: true,
    hapticEnabled: true,
    theme: 'light',
  },
  permissions: {
    appUsageGranted: false,
    notificationsGranted: false,
  },
  onboardingCompleted: false,
  tutorialCompleted: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setProfile: (state, action) => {
      state.profile = {...state.profile, ...action.payload};
    },
    setPreference: (state, action) => {
      const {key, value} = action.payload;
      state.preferences[key] = value;
    },
    setPermission: (state, action) => {
      const {key, value} = action.payload;
      state.permissions[key] = value;
    },
    completeOnboarding: state => {
      state.onboardingCompleted = true;
    },
    completeTutorial: state => {
      state.tutorialCompleted = true;
    },
    resetUser: () => initialState,
  },
});

export const {
  setProfile,
  setPreference,
  setPermission,
  completeOnboarding,
  completeTutorial,
  resetUser,
} = userSlice.actions;

export default userSlice.reducer;
