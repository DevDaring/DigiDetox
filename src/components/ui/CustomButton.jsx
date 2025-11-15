import React from 'react';
import {TouchableOpacity, Text, StyleSheet, ActivityIndicator} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import theme from '../../config/theme';

const CustomButton = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  fullWidth = false,
  style,
}) => {
  const buttonStyles = [
    styles.button,
    styles[size],
    fullWidth && styles.fullWidth,
    disabled && styles.disabled,
    style,
  ];

  const getColors = () => {
    switch (variant) {
      case 'primary':
        return [theme.colors.primary, theme.colors.primaryDark];
      case 'secondary':
        return [theme.colors.secondary, theme.colors.secondaryDark];
      case 'accent':
        return [theme.colors.accent, theme.colors.accentDark];
      case 'calm':
        return [theme.colors.calm, theme.colors.info];
      default:
        return [theme.colors.primary, theme.colors.primaryDark];
    }
  };

  const renderContent = () => (
    <>
      {loading ? (
        <ActivityIndicator color={theme.colors.surface} size="small" />
      ) : (
        <>
          {icon && <>{icon}</>}
          <Text style={[styles.text, styles[`text${size}`]]}>{title}</Text>
        </>
      )}
    </>
  );

  if (variant === 'outline') {
    return (
      <TouchableOpacity
        style={[buttonStyles, styles.outline]}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.7}>
        <Text style={[styles.outlineText, styles[`text${size}`]]}>{title}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={buttonStyles}>
      <LinearGradient
        colors={getColors()}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={styles.gradient}>
        {renderContent()}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: theme.borderRadius.md,
    overflow: 'hidden',
    ...theme.shadows.sm,
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
  small: {
    paddingVertical: theme.spacing.sm,
  },
  medium: {
    paddingVertical: theme.spacing.md,
  },
  large: {
    paddingVertical: theme.spacing.lg,
  },
  fullWidth: {
    width: '100%',
  },
  text: {
    color: theme.colors.surface,
    fontWeight: '600',
    textAlign: 'center',
  },
  textsmall: {
    fontSize: theme.typography.sm,
  },
  textmedium: {
    fontSize: theme.typography.md,
  },
  textlarge: {
    fontSize: theme.typography.lg,
  },
  disabled: {
    opacity: 0.5,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: theme.colors.primary,
    paddingVertical: theme.spacing.md - 2,
  },
  outlineText: {
    color: theme.colors.primary,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default CustomButton;
