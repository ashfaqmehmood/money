/**
 * Theme Context Provider
 * Centralized theme management with system color scheme detection
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import * as SystemUI from 'expo-system-ui';
import { useFinanceStore } from '@/store/useFinanceStore';
import { getTheme, Theme } from '@/theme';
import { ThemeMode } from '@/types';

interface ThemeContextValue {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const { userPreferences, setTheme, isDarkMode, toggleTheme: storeToggleTheme } = useFinanceStore();
  const [effectiveIsDark, setEffectiveIsDark] = useState(false);

  // Determine effective dark mode based on user preference
  useEffect(() => {
    const shouldBeDark =
      userPreferences.theme === ThemeMode.DARK ||
      (userPreferences.theme === ThemeMode.SYSTEM && systemColorScheme === 'dark');

    setEffectiveIsDark(shouldBeDark);

    // Update store
    if (shouldBeDark !== isDarkMode) {
      useFinanceStore.setState({ isDarkMode: shouldBeDark });
    }

    // Update system UI
    const theme = getTheme(shouldBeDark);
    SystemUI.setBackgroundColorAsync(theme.colors.background);
  }, [userPreferences.theme, systemColorScheme]);

  const theme = getTheme(effectiveIsDark);

  const value: ThemeContextValue = {
    theme,
    isDark: effectiveIsDark,
    toggleTheme: storeToggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
