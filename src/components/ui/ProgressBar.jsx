import React, {useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import theme from '../../config/theme';

const ProgressBar = ({
  progress = 0,
  height = 12,
  showLabel = false,
  label,
  color = 'primary',
  style,
  animated = true,
}) => {
  const progressValue = useSharedValue(0);

  useEffect(() => {
    const clampedProgress = Math.min(Math.max(progress, 0), 100);
    if (animated) {
      progressValue.value = withSpring(clampedProgress, {
        damping: 15,
        stiffness: 100,
      });
    } else {
      progressValue.value = clampedProgress;
    }
  }, [progress, animated]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progressValue.value}%`,
  }));

  const getColors = () => {
    switch (color) {
      case 'primary':
        return [theme.colors.primaryLight, theme.colors.primary];
      case 'secondary':
        return [theme.colors.secondaryLight, theme.colors.secondary];
      case 'accent':
        return [theme.colors.accentLight, theme.colors.accent];
      case 'success':
        return [theme.colors.secondaryLight, theme.colors.success];
      case 'calm':
        return [theme.colors.calm, theme.colors.info];
      default:
        return [theme.colors.primaryLight, theme.colors.primary];
    }
  };

  return (
    <View style={style}>
      {showLabel && (
        <Text style={styles.label}>
          {label || `${Math.round(progress)}%`}
        </Text>
      )}
      <View style={[styles.container, {height}]}>
        <Animated.View style={[styles.progressContainer, animatedStyle]}>
          <LinearGradient
            colors={getColors()}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={styles.gradient}
          />
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.borderLight,
    borderRadius: theme.borderRadius.round,
    overflow: 'hidden',
  },
  progressContainer: {
    height: '100%',
    borderRadius: theme.borderRadius.round,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
  },
  label: {
    fontSize: theme.typography.sm,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.xs,
    fontWeight: '500',
  },
});

export default ProgressBar;
