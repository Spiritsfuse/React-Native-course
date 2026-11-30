import { Tabs, TabList, TabTrigger, TabSlot, type TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette } from '@/constants/theme';

// Web has no native tab bar, so we draw a notebook-style bottom bar.
export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ flex: 1 }} />
      <TabList style={styles.bar}>
        <TabTrigger name="index" href="/" asChild>
          <TabButton>Home</TabButton>
        </TabTrigger>
        <TabTrigger name="explore" href="/explore" asChild>
          <TabButton>Explore</TabButton>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

function TabButton({ children, isFocused, onPress }: TabTriggerSlotProps) {
  return (
    <Pressable onPress={onPress} accessibilityRole="tab" style={styles.button}>
      <View style={[styles.label, isFocused && styles.labelActive]}>
        <Text style={[styles.text, isFocused && styles.textActive]}>{children}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: Palette.paper,
    borderTopWidth: 2,
    borderTopColor: Palette.ink,
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 8,
  },
  button: {
    flex: 1,
    alignItems: 'center',
  },
  label: {
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: 4,
  },
  labelActive: {
    backgroundColor: Palette.highlighter,
  },
  text: {
    fontFamily: Fonts.mono,
    fontSize: 13,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: Palette.inkFaint,
  },
  textActive: {
    color: Palette.ink,
    fontWeight: '700',
  },
});
