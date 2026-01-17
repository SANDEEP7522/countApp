// Reusable custom Button component for React Native

import {
  ActivityIndicator, // Shows loader when button is in loading state
  StyleSheet,
  Text,
  TouchableOpacity, // Button wrapper with press handling
  TouchableOpacityProps,
  View,
  ViewStyle,
} from 'react-native';
import React from 'react';
import { colors } from '../../thems/colors';
import { spacing, typography } from '../../thems/typography';

// Button props extending default TouchableOpacity props
interface ButtonProps extends TouchableOpacityProps {
  title: string; // Button text
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'; // Button style variant
  size?: 'small' | 'medium' | 'large'; // Button size
  loading?: boolean; // Shows loader & disables button
  fullWidth?: boolean; // Makes button full width
  icon?: React.ReactNode; // Optional icon (future use)
}

const MyButton: React.FC<ButtonProps> = ({
  title,
  variant = 'primary', // Default variant
  size = 'medium', // Default size
  loading = false, // Loader off by default
  fullWidth = false, // Not full width by default
  icon,
  style,
  disabled,
  ...props
}) => {
  // Dynamically build button styles based on props
  const buttonStyle = [
    styles.button,
    styles[variant],
    styles[`${size}Size`],
    fullWidth ? styles.fullWidth : undefined,
    disabled || loading ? styles.disabled : undefined,
  ];

  return (
    <TouchableOpacity
      style={[buttonStyle, style]}
      disabled={disabled || loading} // Disable interaction when loading/disabled
      {...props}
    >
      {loading ? (
        // Show loader when loading is true
        <ActivityIndicator
          color={variant === 'outline' ? colors.primary : colors.white}
        />
      ) : (
        <>
          {/* Button text styled according to variant */}
          <Text style={[styles.text, styles[`${variant}Text`]]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

export default MyButton;

// Stylesheet for button variants, sizes & states
const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
  },

  // Variant styles
  primary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.secondary,
    borderColor: colors.secondary,
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: colors.primary,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
  },

  smallSize: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  mediumSize: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 4,
  },
  largeSize: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },

  fullWidth: {
    width: '100%',
  },

  disabled: {
    opacity: 0.5,
  },

  text: {
    ...typography.button,
  },

  primaryText: {
    color: colors.white,
  },
  secondaryText: {
    color: colors.white,
  },
  outlineText: {
    color: colors.primary,
  },
  ghostText: {
    color: colors.primary,
  },
});
