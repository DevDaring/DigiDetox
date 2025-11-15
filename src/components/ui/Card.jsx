import React from 'react';
import {View, StyleSheet, TouchableOpacity} from 'react-native';
import theme from '../../config/theme';

const Card = ({
  children,
  onPress,
  style,
  elevation = 'md',
  padding = 'md',
  borderColor,
}) => {
  const cardStyles = [
    styles.card,
    theme.shadows[elevation],
    styles[`padding${padding}`],
    borderColor && {borderColor, borderWidth: 1},
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        style={cardStyles}
        onPress={onPress}
        activeOpacity={0.9}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyles}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
  },
  paddingsm: {
    padding: theme.spacing.sm,
  },
  paddingmd: {
    padding: theme.spacing.md,
  },
  paddinglg: {
    padding: theme.spacing.lg,
  },
  paddingxl: {
    padding: theme.spacing.xl,
  },
});

export default Card;
