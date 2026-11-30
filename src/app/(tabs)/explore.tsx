import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Fonts, Palette, Spacing } from '@/constants/theme';

type CampusTip = {
  id: string;
  title: string;
  body: string;
};

const campusTips: CampusTip[] = [
  {
    id: 'hours',
    title: 'Store hours',
    body: 'Open 8 AM to 11 PM on class days, 10 AM to 9 PM on weekends.',
  },
  {
    id: 'pickup',
    title: 'Pickup counter',
    body: 'Ground floor of the Student Activity Centre, next to the photocopy room.',
  },
  {
    id: 'exam',
    title: 'Exam week',
    body: 'Blue pens, graph sheets and highlighters are restocked every Monday.',
  },
];

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>EXPLORE</Text>
        <Text style={styles.title}>Around the campus store</Text>
        <Text style={styles.intro}>Handy notes for students who are new to the campus store.</Text>

        {campusTips.map((tip, index) => (
          <View key={tip.id} style={styles.tipRow}>
            <Text style={styles.tipIndex}>{String(index + 1).padStart(2, '0')}</Text>
            <View style={styles.tipText}>
              <Text style={styles.tipTitle}>{tip.title}</Text>
              <Text style={styles.tipBody}>{tip.body}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Palette.paper,
  },
  content: {
    padding: Spacing.xl,
    paddingBottom: Spacing.xxl,
  },
  kicker: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 2,
    color: Palette.margin,
  },
  title: {
    fontFamily: Fonts.serif,
    fontSize: 28,
    fontWeight: '700',
    color: Palette.ink,
    marginTop: Spacing.xs,
  },
  intro: {
    fontSize: 14,
    lineHeight: 21,
    color: Palette.inkSoft,
    marginTop: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  tipRow: {
    flexDirection: 'row',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Palette.rule,
  },
  tipIndex: {
    fontFamily: Fonts.mono,
    fontSize: 14,
    fontWeight: '700',
    color: Palette.margin,
    width: 36,
  },
  tipText: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Palette.ink,
  },
  tipBody: {
    fontSize: 14,
    lineHeight: 20,
    color: Palette.inkSoft,
    marginTop: 2,
  },
});
