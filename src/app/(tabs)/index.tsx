import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { categories, type Category } from '@/data/categories';

export default function HomeScreen() {
  const router = useRouter();

  // Controlled search input: the TextInput always shows searchQuery.
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  const handleCategoryPress = (category: Category) => {
    // Navigation happens inside the press callback, so it only runs on a tap.
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      {/* HEADER: notebook page top with a red margin line */}
      <View style={styles.header}>
        <View style={styles.marginLine} />

        <View style={styles.brandRow}>
          <View style={styles.brandBlock}>
            <Text style={styles.kicker}>VOL. 01 · CAMPUS ESSENTIALS</Text>
            <Text style={styles.brand}>CampusStore</Text>
          </View>
          <View style={styles.stamp}>
            <Text style={styles.stampText}>OPEN</Text>
            <Text style={styles.stampSub}>till 11 PM</Text>
          </View>
        </View>

        <View style={styles.taglineWrap}>
          <Text style={styles.tagline}>Ready for your next class</Text>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationPin}>📍</Text>
          <View style={styles.locationTextWrap}>
            <Text style={styles.locationLabel}>Delivering to</Text>
            <Text style={styles.locationValue}>Hostel Block C · North Campus</Text>
          </View>
        </View>
      </View>

      {/* SEARCH: controlled with useState */}
      <View style={styles.searchSection}>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>✎</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, pens, Maggi, bottles..."
            placeholderTextColor={Palette.inkFaint}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            accessibilityLabel="Search campus essentials"
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={styles.clearText}>CLEAR</Text>
            </Pressable>
          )}
        </View>

        {trimmedQuery.length > 0 && (
          <View style={styles.previewRow}>
            <Text style={styles.previewLabel}>Searching for:</Text>
            <Text style={styles.previewQuery} numberOfLines={1}>
              {trimmedQuery}
            </Text>
          </View>
        )}
      </View>

      {/* SCROLLABLE CONTENT */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionNumber}>01</Text>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
        </View>
        <Text style={styles.sectionIntro}>
          Everything a student needs between lectures, labs and late-night study sessions:
          stationery, snacks, study gear, bottles and room essentials, all from the campus store.
        </Text>

        {/* Two-column grid built from the categories array */}
        <View style={styles.grid}>
          {categories.map((category) => (
            <View key={category.id} style={styles.gridCell}>
              <CategoryCard category={category} onPress={handleCategoryPress} />
            </View>
          ))}
        </View>

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>Note to self</Text>
          <Text style={styles.noteBody}>
            {categories.length} shelves are stocked this semester. Tap a card to open its shelf.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Palette.paper,
  },

  // HEADER
  header: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xl,
    paddingLeft: Spacing.xxl + Spacing.sm,
    paddingRight: Spacing.xl,
    backgroundColor: Palette.paper,
    borderBottomWidth: 2,
    borderBottomColor: Palette.ink,
  },
  marginLine: {
    position: 'absolute',
    left: Spacing.xl,
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: Palette.margin,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandBlock: {
    flex: 1,
  },
  kicker: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.5,
    color: Palette.inkSoft,
  },
  brand: {
    fontFamily: Fonts.serif,
    fontSize: 34,
    fontWeight: '700',
    color: Palette.ink,
    marginTop: 2,
  },
  stamp: {
    borderWidth: 2,
    borderColor: Palette.margin,
    borderRadius: 6,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    alignItems: 'center',
    transform: [{ rotate: '-6deg' }],
  },
  stampText: {
    fontFamily: Fonts.mono,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.margin,
    letterSpacing: 2,
  },
  stampSub: {
    fontFamily: Fonts.mono,
    fontSize: 9,
    color: Palette.margin,
  },
  taglineWrap: {
    alignSelf: 'flex-start',
    backgroundColor: Palette.highlighter,
    paddingHorizontal: Spacing.xs,
    marginTop: Spacing.sm,
  },
  tagline: {
    fontSize: 16,
    fontStyle: 'italic',
    color: Palette.ink,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  locationPin: {
    fontSize: 18,
    marginRight: Spacing.sm,
  },
  locationTextWrap: {
    flex: 1,
  },
  locationLabel: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: Palette.inkFaint,
  },
  locationValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Palette.ink,
  },

  // SEARCH
  searchSection: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    paddingHorizontal: Spacing.md,
    backgroundColor: Palette.card,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderColor: Palette.ink,
    borderRadius: 10,
  },
  searchIcon: {
    fontSize: 18,
    color: Palette.ink,
    marginRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: Palette.ink,
    paddingVertical: 0,
    outlineWidth: 0,
  },
  clearButton: {
    marginLeft: Spacing.sm,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    borderRadius: 4,
    backgroundColor: Palette.ink,
  },
  clearText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    color: Palette.paper,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  previewLabel: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    color: Palette.inkSoft,
    marginRight: Spacing.xs,
  },
  previewQuery: {
    flexShrink: 1,
    fontSize: 14,
    fontWeight: '700',
    color: Palette.ink,
    backgroundColor: Palette.highlighter,
    paddingHorizontal: Spacing.xs,
  },

  // CONTENT
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  sectionNumber: {
    fontFamily: Fonts.mono,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.margin,
    marginRight: Spacing.sm,
  },
  sectionTitle: {
    fontFamily: Fonts.serif,
    fontSize: 24,
    fontWeight: '700',
    color: Palette.ink,
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 22,
    color: Palette.inkSoft,
    marginTop: Spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: Spacing.lg,
    marginHorizontal: -Spacing.sm / 2,
  },
  gridCell: {
    width: '50%',
    paddingHorizontal: Spacing.sm / 2,
    paddingBottom: Spacing.md,
  },
  noteCard: {
    marginTop: Spacing.xl,
    padding: Spacing.lg,
    backgroundColor: Palette.highlighter,
    borderWidth: 2,
    borderColor: Palette.ink,
    borderRadius: 4,
    transform: [{ rotate: '-1deg' }],
  },
  noteTitle: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: Palette.ink,
  },
  noteBody: {
    fontSize: 14,
    lineHeight: 20,
    color: Palette.ink,
    marginTop: Spacing.xs,
  },
});
