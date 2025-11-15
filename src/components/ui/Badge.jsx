import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import theme from '../../config/theme';

const Badge = ({
  text,
  variant = 'primary',
  size = 'medium',
  style,
}) => {
  const getBackgroundColor = () => {
    switch (variant) {
      case 'primary':
        return theme.colors.primaryLight;
      case 'secondary':
        return theme.colors.secondaryLight;
      case 'accent':
        return theme.colors.accentLight;
      case 'success':
        return theme.colors.success;
      case 'warning':
        return theme.colors.warning;
      case 'calm':
        return theme.colors.calm;
      default:
        return theme.colors.primaryLight;
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'primary':
        return theme.colors.primaryDark;
      case 'secondary':
        return theme.colors.secondaryDark;
      case 'accent':
        return theme.colors.accentDark;
      default:
        return theme.colors.textDark;
    }
  };

  return (
    <View
      style={[
        styles.badge,
        styles[size],
        {backgroundColor: getBackgroundColor()},
        style,
      ]}>
      <Text
        style={[
          styles.text,
          styles[`text${size}`],
          {color: getTextColor()},
        ]}>
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: theme.borderRadius.round,
    paddingHorizontal: theme.spacing.sm,
    alignSelf: 'flex-start',
  },
  small: {
    paddingVertical: theme.spacing.xs / 2,
  },
  medium: {
    paddingVertical: theme.spacing.xs,
  },
  large: {
    paddingVertical: theme.spacing.sm,
  },
  text: {
    fontWeight: '600',
  },
  textsmall: {
    fontSize: theme.typography.xs,
  },
  textmedium: {
    fontSize: theme.typography.sm,
  },
  textlarge: {
    fontSize: theme.typography.md,
  },
});

export default Badge;
