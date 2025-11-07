/**
 * Main Entry Point
 * Redirects to the tabs layout
 */

import { Redirect } from 'expo-router';

export default function Index() {
  return <Redirect href="/(tabs)" />;
}
