import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';
import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

// One reusable "index card" for every category in the grid.
export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  // If the remote photo fails (offline, blocked), show the first letter instead.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <View style={styles.imageFrame}>
        {imageFailed ? (
          <View style={styles.fallback}>
            <Text style={styles.fallbackLetter}>{category.name.charAt(0)}</Text>
          </View>
        ) : (
          <Image
            source={{ uri: category.image }}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel={`${category.name} photo`}
            onError={() => setImageFailed(true)}
          />
        )}
      </View>

      <View style={styles.labelRow}>
        <Text style={styles.name} numberOfLines={1}>
          {category.name}
        </Text>
        <Text style={styles.arrow}>→</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.card,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: Palette.ink,
    borderRadius: 12,
    padding: Spacing.sm,
  },
  cardPressed: {
    backgroundColor: Palette.highlighter,
    borderBottomWidth: 2,
    marginTop: 3,
  },
  imageFrame: {
    width: '100%',
    aspectRatio: 1.15,
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: Palette.paperDeep,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.sky,
  },
  fallbackLetter: {
    fontFamily: Fonts.serif,
    fontSize: 40,
    fontWeight: '700',
    color: Palette.ink,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
    paddingHorizontal: 2,
  },
  name: {
    flex: 1,
    fontFamily: Fonts.serif,
    fontSize: 15,
    fontWeight: '700',
    color: Palette.ink,
  },
  arrow: {
    fontFamily: Fonts.mono,
    fontSize: 14,
    color: Palette.margin,
    marginLeft: Spacing.xs,
  },
});
