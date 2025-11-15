// Modest, cheerful, and calm color palette
export const colors = {
  // Primary - Soft, calming blue
  primary: '#6B9BD1',
  primaryLight: '#A4C8E1',
  primaryDark: '#4A7BA7',

  // Secondary - Gentle green (growth, nature)
  secondary: '#7EC8A3',
  secondaryLight: '#B0DFC5',
  secondaryDark: '#5A9D7A',

  // Accent - Warm, cheerful coral
  accent: '#F4A586',
  accentLight: '#FFCDB3',
  accentDark: '#E88A6A',

  // Neutral - Soft, warm grays
  background: '#F8F9FA',
  surface: '#FFFFFF',
  surfaceLight: '#FEFEFE',
  card: '#FFFFFF',

  // Text - Gentle contrast
  text: '#4A5568',
  textLight: '#718096',
  textDark: '#2D3748',

  // Semantic colors - Soft and non-alarming
  success: '#7EC8A3',
  warning: '#F6C177',
  error: '#E9A0A0',
  info: '#A4C8E1',

  // Game-specific
  focus: '#9B89B3', // Gentle purple for concentration
  calm: '#B8D8D8', // Soft teal for peaceful moments
  energy: '#FFD4A3', // Warm peach for motivation

  // Overlay
  overlay: 'rgba(74, 85, 104, 0.5)',
  overlayLight: 'rgba(74, 85, 104, 0.2)',

  // Border
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 9999,
};

export const typography = {
  // Font families (can be customized with custom fonts)
  regular: 'System',
  medium: 'System',
  bold: 'System',

  // Font sizes - modest and readable
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,

  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.8,
  },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
};

export const animations = {
  // Gentle, calm animation durations
  fast: 200,
  normal: 300,
  slow: 500,

  // Easing curves
  easing: {
    gentle: 'ease-in-out',
    smooth: 'ease-out',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },
};

export default {
  colors,
  spacing,
  borderRadius,
  typography,
  shadows,
  animations,
};
