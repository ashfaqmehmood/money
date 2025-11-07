/**
 * Card Component - ShadCN-inspired
 * Minimal, sleek card with consistent styling
 */

import React from 'react';
import { View, ViewStyle, StyleSheet, Pressable } from 'react-native';
import { useFinanceStore } from '@/store/useFinanceStore';
import { getTheme } from '@/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  variant = 'default',
}) => {
  const { isDarkMode } = useFinanceStore();
  const theme = getTheme(isDarkMode);

  const cardStyles = [
    styles.card,
    {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.lg,
    },
    variant === 'elevated' && theme.shadows.md,
    variant === 'outlined' && {
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        style={({ pressed }) => [
          ...cardStyles,
          pressed && { opacity: 0.8 },
        ]}
        onPress={onPress}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={cardStyles}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    padding: 16,
  },
});
