/**
 * Text Component - ShadCN-inspired
 * Consistent typography across the app
 */

import React from 'react';
import { Text as RNText, TextStyle, StyleSheet } from 'react-native';
import { useFinanceStore } from '@/store/useFinanceStore';
import { getTheme } from '@/theme';

interface TextProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'label';
  color?: 'foreground' | 'muted' | 'success' | 'destructive' | 'warning' | 'info';
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold';
  align?: 'left' | 'center' | 'right';
  style?: TextStyle;
  numberOfLines?: number;
}

export const Text: React.FC<TextProps> = ({
  children,
  variant = 'body',
  color = 'foreground',
  weight = 'normal',
  align = 'left',
  style,
  numberOfLines,
}) => {
  const { isDarkMode } = useFinanceStore();
  const theme = getTheme(isDarkMode);

  const getVariantStyles = (): TextStyle => {
    switch (variant) {
      case 'h1':
        return {
          fontSize: theme.typography.fontSizes['4xl'],
          fontWeight: theme.typography.fontWeights.bold,
          lineHeight: theme.typography.fontSizes['4xl'] * 1.2,
        };
      case 'h2':
        return {
          fontSize: theme.typography.fontSizes['3xl'],
          fontWeight: theme.typography.fontWeights.bold,
          lineHeight: theme.typography.fontSizes['3xl'] * 1.2,
        };
      case 'h3':
        return {
          fontSize: theme.typography.fontSizes['2xl'],
          fontWeight: theme.typography.fontWeights.semibold,
          lineHeight: theme.typography.fontSizes['2xl'] * 1.3,
        };
      case 'h4':
        return {
          fontSize: theme.typography.fontSizes.xl,
          fontWeight: theme.typography.fontWeights.semibold,
          lineHeight: theme.typography.fontSizes.xl * 1.3,
        };
      case 'body':
        return {
          fontSize: theme.typography.fontSizes.base,
          fontWeight: theme.typography.fontWeights.normal,
          lineHeight: theme.typography.fontSizes.base * 1.5,
        };
      case 'caption':
        return {
          fontSize: theme.typography.fontSizes.sm,
          fontWeight: theme.typography.fontWeights.normal,
          lineHeight: theme.typography.fontSizes.sm * 1.4,
        };
      case 'label':
        return {
          fontSize: theme.typography.fontSizes.xs,
          fontWeight: theme.typography.fontWeights.medium,
          lineHeight: theme.typography.fontSizes.xs * 1.4,
          letterSpacing: 0.5,
          textTransform: 'uppercase',
        };
    }
  };

  const getColor = (): string => {
    switch (color) {
      case 'foreground':
        return theme.colors.foreground;
      case 'muted':
        return theme.colors.mutedForeground;
      case 'success':
        return theme.colors.success;
      case 'destructive':
        return theme.colors.destructive;
      case 'warning':
        return theme.colors.warning;
      case 'info':
        return theme.colors.info;
    }
  };

  return (
    <RNText
      style={[
        getVariantStyles(),
        {
          color: getColor(),
          fontWeight: theme.typography.fontWeights[weight],
          textAlign: align,
        },
        style,
      ]}
      numberOfLines={numberOfLines}
    >
      {children}
    </RNText>
  );
};
