import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Fonts, Palette, Spacing } from '@/constants/theme';
import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const router = useRouter();
  // Typed route param: /category/stationery -> id === 'stationery'
  const { id } = useLocalSearchParams<{ id: string }>();

  // find returns one Category, or undefined for an unknown id.
  const category = categories.find((item) => item.id === id);

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.content}>
          <Image source={{ uri: category.image }} style={styles.banner} resizeMode="cover" />
          <Text style={styles.kicker}>SHELF · {category.id.toUpperCase()}</Text>
          <Text style={styles.title}>{category.name}</Text>
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Products coming next. The shelf is being stocked.</Text>
          </View>
        </View>
      ) : (
        <View style={styles.notFound}>
          <Text style={styles.notFoundCode}>?</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundBody}>
            There is no shelf with the id &quot;{id ?? 'unknown'}&quot; in the campus store.
          </Text>
          <Pressable onPress={goBack} style={styles.backButton} accessibilityRole="button">
            <Text style={styles.backButtonText}>← Back to Home</Text>
          </Pressable>
        </View>
      )}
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
  },
  banner: {
    width: '100%',
    height: 160,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Palette.ink,
    backgroundColor: Palette.paperDeep,
  },
  kicker: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    letterSpacing: 2,
    color: Palette.margin,
    marginTop: Spacing.lg,
  },
  title: {
    fontFamily: Fonts.serif,
    fontSize: 30,
    fontWeight: '700',
    color: Palette.ink,
    marginTop: Spacing.xs,
  },
  placeholder: {
    marginTop: Spacing.lg,
    padding: Spacing.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Palette.inkFaint,
    borderRadius: 8,
  },
  placeholderText: {
    fontSize: 15,
    color: Palette.inkSoft,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xxl,
  },
  notFoundCode: {
    fontFamily: Fonts.serif,
    fontSize: 64,
    fontWeight: '700',
    color: Palette.margin,
  },
  notFoundTitle: {
    fontFamily: Fonts.serif,
    fontSize: 24,
    fontWeight: '700',
    color: Palette.ink,
    marginTop: Spacing.sm,
  },
  notFoundBody: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: Palette.inkSoft,
    marginTop: Spacing.sm,
  },
  backButton: {
    marginTop: Spacing.xl,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    backgroundColor: Palette.ink,
    borderRadius: 8,
  },
  backButtonText: {
    fontFamily: Fonts.mono,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.paper,
  },
});
