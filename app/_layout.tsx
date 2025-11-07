/**
 * Root Layout - App Entry Point
 * Initializes theme, database, and navigation
 */

import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFinanceStore } from '@/store/useFinanceStore';
import { getTheme } from '@/theme';
import { initDatabase } from '@/lib/database';

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);
  const { isDarkMode } = useFinanceStore();
  const theme = getTheme(isDarkMode);

  useEffect(() => {
    const initialize = async () => {
      try {
        // Initialize database
        await initDatabase();

        // Set system UI colors
        await SystemUI.setBackgroundColorAsync(theme.colors.background);

        // Mark as ready
        setIsReady(true);
      } catch (error) {
        console.error('Initialization error:', error);
        setIsReady(true); // Still show the app even if initialization fails
      }
    };

    initialize();
  }, []);

  if (!isReady) {
    return (
      <View style={[styles.loading, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: theme.colors.background,
          },
        }}
      />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
