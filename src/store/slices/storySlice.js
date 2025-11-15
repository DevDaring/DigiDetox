import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  currentChapter: 1,
  currentScene: 1,
  choicesMade: [],
  characterRelationships: {},
  narrativeBranch: 'default',
  unlockedEndings: [],
  currentDialogue: null,
  storyProgress: 0,
  emotionalState: 'neutral',
  completedCutscenes: [],
};

const storySlice = createSlice({
  name: 'story',
  initialState,
  reducers: {
    setChapter: (state, action) => {
      state.currentChapter = action.payload;
    },
    setScene: (state, action) => {
      state.currentScene = action.payload;
    },
    nextScene: state => {
      state.currentScene += 1;
    },
    makeChoice: (state, action) => {
      const choice = {
        ...action.payload,
        timestamp: new Date().toISOString(),
        chapter: state.currentChapter,
        scene: state.currentScene,
      };
      state.choicesMade.push(choice);

      // Update narrative branch based on choice
      if (action.payload.branchImpact) {
        state.narrativeBranch = action.payload.branchImpact;
      }
    },
    updateRelationship: (state, action) => {
      const {character, change} = action.payload;
      const current = state.characterRelationships[character] || 0;
      state.characterRelationships[character] = Math.max(
        -100,
        Math.min(100, current + change),
      );
    },
    unlockEnding: (state, action) => {
      const endingId = action.payload;
      if (!state.unlockedEndings.includes(endingId)) {
        state.unlockedEndings.push(endingId);
      }
    },
    setDialogue: (state, action) => {
      state.currentDialogue = action.payload;
    },
    clearDialogue: state => {
      state.currentDialogue = null;
    },
    updateStoryProgress: (state, action) => {
      state.storyProgress = Math.min(100, action.payload);
    },
    setEmotionalState: (state, action) => {
      state.emotionalState = action.payload;
    },
    completeCutscene: (state, action) => {
      const cutsceneId = action.payload;
      if (!state.completedCutscenes.includes(cutsceneId)) {
        state.completedCutscenes.push(cutsceneId);
      }
    },
    resetStory: () => initialState,
  },
});

export const {
  setChapter,
  setScene,
  nextScene,
  makeChoice,
  updateRelationship,
  unlockEnding,
  setDialogue,
  clearDialogue,
  updateStoryProgress,
  setEmotionalState,
  completeCutscene,
  resetStory,
} = storySlice.actions;

export default storySlice.reducer;
