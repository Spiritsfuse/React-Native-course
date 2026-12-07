import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { Fonts, Palette } from '@/constants/theme';

// Root Stack: the (tabs) group sits at the bottom, category details push on top of it.
export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Palette.paper },
          headerTintColor: Palette.ink,
          headerTitleStyle: { fontFamily: Fonts.serif, fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: Palette.paper },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="category/[id]" options={{ title: 'Category' }} />
      </Stack>
    </>
  );
}
