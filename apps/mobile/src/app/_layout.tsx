import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LUXURY_THEME } from '@/theme';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: LUXURY_THEME.obsidian },
          headerTintColor: LUXURY_THEME.gold,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: LUXURY_THEME.ivory },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="property/[id]" options={{ title: 'Estate Intelligence & 4D Tour' }} />
      </Stack>
    </>
  );
}
