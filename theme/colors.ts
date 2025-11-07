/**
 * ShadCN-inspired color palette for light and dark themes
 * Minimal, sleek, and modern design system
 */

export const lightColors = {
  // Base colors
  background: '#FFFFFF',
  foreground: '#0A0A0A',

  // Card colors
  card: '#FFFFFF',
  cardForeground: '#0A0A0A',

  // Popover colors
  popover: '#FFFFFF',
  popoverForeground: '#0A0A0A',

  // Primary colors
  primary: '#0A0A0A',
  primaryForeground: '#FAFAFA',

  // Secondary colors
  secondary: '#F5F5F5',
  secondaryForeground: '#0A0A0A',

  // Muted colors
  muted: '#F5F5F5',
  mutedForeground: '#737373',

  // Accent colors
  accent: '#F5F5F5',
  accentForeground: '#0A0A0A',

  // Destructive colors
  destructive: '#EF4444',
  destructiveForeground: '#FAFAFA',

  // Success colors
  success: '#10B981',
  successForeground: '#FAFAFA',

  // Warning colors
  warning: '#F59E0B',
  warningForeground: '#FAFAFA',

  // Info colors
  info: '#3B82F6',
  infoForeground: '#FAFAFA',

  // Border colors
  border: '#E5E5E5',
  input: '#E5E5E5',

  // Ring color for focus states
  ring: '#0A0A0A',

  // Chart colors
  chart1: '#3B82F6',
  chart2: '#10B981',
  chart3: '#F59E0B',
  chart4: '#EF4444',
  chart5: '#8B5CF6',

  // Finance-specific colors
  income: '#10B981',
  expense: '#EF4444',
  transfer: '#3B82F6',

  // Gradient colors
  gradientStart: '#FAFAFA',
  gradientEnd: '#F5F5F5',
};

export const darkColors = {
  // Base colors
  background: '#0A0A0A',
  foreground: '#FAFAFA',

  // Card colors
  card: '#121212',
  cardForeground: '#FAFAFA',

  // Popover colors
  popover: '#121212',
  popoverForeground: '#FAFAFA',

  // Primary colors
  primary: '#FAFAFA',
  primaryForeground: '#0A0A0A',

  // Secondary colors
  secondary: '#1F1F1F',
  secondaryForeground: '#FAFAFA',

  // Muted colors
  muted: '#1F1F1F',
  mutedForeground: '#A3A3A3',

  // Accent colors
  accent: '#1F1F1F',
  accentForeground: '#FAFAFA',

  // Destructive colors
  destructive: '#DC2626',
  destructiveForeground: '#FAFAFA',

  // Success colors
  success: '#059669',
  successForeground: '#FAFAFA',

  // Warning colors
  warning: '#D97706',
  warningForeground: '#FAFAFA',

  // Info colors
  info: '#2563EB',
  infoForeground: '#FAFAFA',

  // Border colors
  border: '#262626',
  input: '#262626',

  // Ring color for focus states
  ring: '#FAFAFA',

  // Chart colors
  chart1: '#3B82F6',
  chart2: '#10B981',
  chart3: '#F59E0B',
  chart4: '#EF4444',
  chart5: '#8B5CF6',

  // Finance-specific colors
  income: '#10B981',
  expense: '#EF4444',
  transfer: '#3B82F6',

  // Gradient colors
  gradientStart: '#121212',
  gradientEnd: '#1F1F1F',
};

export type ColorScheme = typeof lightColors;
