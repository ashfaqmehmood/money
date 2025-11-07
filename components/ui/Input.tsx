/**
 * Input Component - ShadCN-inspired
 * Consistent form inputs with validation states
 */

import React from 'react';
import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { useFinanceStore } from '@/store/useFinanceStore';
import { getTheme } from '@/theme';
import { Text } from './Text';

interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  ...inputProps
}) => {
  const { isDarkMode } = useFinanceStore();
  const theme = getTheme(isDarkMode);

  return (
    <View style={styles.container}>
      {label && (
        <Text variant="caption" weight="medium" style={styles.label}>
          {label}
        </Text>
      )}

      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.colors.background,
            borderColor: error ? theme.colors.destructive : theme.colors.border,
            borderRadius: theme.borderRadius.md,
          },
        ]}
      >
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}

        <TextInput
          style={[
            styles.input,
            {
              color: theme.colors.foreground,
              fontSize: theme.typography.fontSizes.base,
            },
          ]}
          placeholderTextColor={theme.colors.mutedForeground}
          {...inputProps}
        />

        {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
      </View>

      {error && (
        <Text variant="caption" color="destructive" style={styles.helperText}>
          {error}
        </Text>
      )}

      {helperText && !error && (
        <Text variant="caption" color="muted" style={styles.helperText}>
          {helperText}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
  },
  leftIcon: {
    marginRight: 8,
  },
  rightIcon: {
    marginLeft: 8,
  },
  helperText: {
    marginTop: 4,
  },
});
