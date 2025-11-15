# DigiDetox 🌱

A calm, cheerful, and modest React Native app that helps users develop better digital habits through engaging gameplay and meaningful insights.

## 🎯 Vision

DigiDetox transforms the journey to digital wellness into an engaging, gentle experience. Through mindful puzzles, meaningful moral dilemmas, and personal insights, users discover healthier relationships with their devices.

## ✨ Features

### 🎮 Engaging Gameplay
- **Mindful Puzzles**: Challenge your focus with pattern recognition, memory, and logic puzzles
- **Moral Dilemmas**: Reflect on meaningful choices that shape your digital journey
- **World Progression**: Journey through 5 themed worlds from Awakening to Harmony
- **Daily Challenges**: Fresh opportunities for growth every day

### 📊 Personal Insights
- **Real-time Analytics**: Track your screen time with beautiful, calm visualizations
- **50-Year Projections**: See the long-term impact of your digital habits
- **Meaningful Comparisons**: Understand what you could achieve with reclaimed time
- **Personalized Recommendations**: Get gentle guidance based on your patterns

### 🌟 Progress & Achievements
- **Daily Streaks**: Build consistency with cheerful encouragement
- **Achievements System**: Celebrate every milestone on your journey
- **Level Progression**: Unlock new content as you grow
- **Story Integration**: Your choices shape a personal narrative

## 🎨 Design Philosophy

### Modest, Cheerful, and Calm

The app embodies these three principles:

- **Modest**: Clean, uncluttered interfaces with purposeful design
- **Cheerful**: Warm colors, gentle animations, and encouraging messaging
- **Calm**: Soft gradients, smooth transitions, and a peaceful aesthetic

### Color Palette

- **Primary (Calming Blue)**: `#6B9BD1` - Peace and clarity
- **Secondary (Gentle Green)**: `#7EC8A3` - Growth and renewal
- **Accent (Warm Coral)**: `#F4A586` - Cheerful motivation
- **Focus (Gentle Purple)**: `#9B89B3` - Concentration
- **Calm (Soft Teal)**: `#B8D8D8` - Tranquility

## 🛠️ Technology Stack

- **React Native 0.72.4**: Cross-platform mobile development
- **React Navigation**: Smooth, intuitive navigation
- **Redux Toolkit**: Predictable state management
- **React Native Reanimated**: Gentle, performant animations
- **React Native Linear Gradient**: Beautiful color transitions
- **AsyncStorage**: Local data persistence

## 📁 Project Structure

```
DigiDetox/
├── src/
│   ├── screens/
│   │   ├── onboarding/          # Welcome, Permissions, Assessment, Tutorial
│   │   ├── game/                # Main game screens and puzzles
│   │   ├── analytics/           # Insights and projections
│   │   └── profile/             # User profile and achievements
│   │
│   ├── components/
│   │   ├── ui/                  # Reusable UI components
│   │   ├── game/                # Game-specific components
│   │   ├── analytics/           # Chart and visualization components
│   │   └── story/               # Narrative components
│   │
│   ├── navigation/              # Navigation structure
│   ├── store/                   # Redux store and slices
│   ├── services/                # App tracking, storage, analytics
│   ├── utils/                   # Helper functions
│   ├── config/                  # Theme and configuration
│   └── App.jsx                  # Root component
│
├── package.json
├── app.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 16
- React Native development environment set up
- iOS Simulator (Mac) or Android Emulator

### Installation

```bash
# Install dependencies
npm install

# iOS
npx react-native run-ios

# Android
npx react-native run-android
```

## 🎯 Core Screens

### Onboarding Flow
1. **Welcome Screen**: Gentle introduction with feature highlights
2. **Permissions Screen**: Transparent permission requests
3. **Initial Assessment**: Quick self-reflection questionnaire
4. **Tutorial Screen**: Interactive guide to app features

### Main Experience
- **Journey Hub**: Central game screen with current progress
- **World Map**: Visual representation of the 5-world journey
- **Puzzle Screen**: Engaging mental challenges
- **Moral Dilemma**: Thought-provoking scenarios
- **Analytics Dashboard**: Personal insights and projections
- **Profile**: Achievements, stats, and progress

## 🌍 The 5 Worlds

1. **🌅 Awakening**: Begin your journey to awareness (Levels 1-10)
2. **🔍 Discovery**: Uncover patterns and insights (Levels 11-20)
3. **🌱 Growth**: Cultivate better habits (Levels 21-30)
4. **🎯 Mastery**: Strengthen your resolve (Levels 31-40)
5. **⚖️ Harmony**: Find digital balance (Levels 41-50)

## 🎨 UI Components

### Reusable Components
- `CustomButton`: Gradient buttons with multiple variants
- `Card`: Elegant container with elevation
- `ProgressBar`: Animated progress indicator
- `Badge`: Small status indicators
- `Modal`: Gentle modal dialogs
- `AnimatedBackground`: Calm gradient backgrounds

## 📊 State Management

### Redux Slices
- **Game Slice**: Current level, score, lives, streak
- **User Slice**: Profile, preferences, permissions
- **Progress Slice**: Achievements, completed levels, stats
- **Analytics Slice**: Usage data, projections, insights
- **Story Slice**: Narrative choices and progression

## 🎭 Key Features

### Gamification
- Score system with multipliers
- Streak tracking for consistency
- Lives system for gentle challenge
- Power-ups and rewards
- Achievement unlocking

### Analytics
- Daily/Weekly/Monthly usage tracking
- Peak usage time identification
- App category breakdown
- Lifetime projections
- Skill comparison metrics

### Story Integration
- Narrative branches based on choices
- Character relationship tracking
- Multiple endings to unlock
- Emotional state tracking
- Cutscene completion

## 🔮 Future Enhancements

- Boss battle implementation
- More puzzle types (creativity, focus exercises)
- Social features (leaderboards, challenges)
- Accountability partner system
- Advanced analytics and AI insights
- Voice narration
- Custom theme options
- Offline mode enhancements

## 🧘 Philosophy

DigiDetox is built on the principle that change comes through awareness, not shame. Every interaction is designed to be:

- **Non-judgmental**: No guilt, only gentle encouragement
- **Empowering**: You're in control of your journey
- **Sustainable**: Small, consistent steps over dramatic changes
- **Joyful**: Growth should feel good, not burdensome

## 📱 Privacy First

- All data stored locally on device
- No external data collection
- No ads or tracking
- Complete user control
- Transparent permissions

## 🙏 Acknowledgments

Created with care for anyone seeking a healthier relationship with technology. May your journey be gentle and transformative.

---

**Made with 💚 for digital wellness**
