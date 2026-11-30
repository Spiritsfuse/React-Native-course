import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { Fonts, Palette, Spacing } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';
import { showAlert } from '@/utils/show-alert';

export default function CategoryScreen() {
  const router = useRouter();
  // Typed route param: /category/stationery -> id === 'stationery'
  const { id } = useLocalSearchParams<{ id: string }>();

  // find -> one category (or undefined); filter -> every product on that shelf.
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    showAlert(
      'Cart coming soon',
      `${product.name} (${product.quantity}) will be addable once the cart is ready.`,
    );
  };

  const goHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  // Invalid id: a separate full-screen view, different from the empty-shelf state.
  if (!category) {
    return (
      <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.notFound}>
          <View style={styles.notFoundStamp}>
            <Text style={styles.notFoundStampText}>404</Text>
          </View>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundBody}>
            There is no shelf with the id &quot;{id ?? 'unknown'}&quot; in the campus store. The link
            may be old or mistyped.
          </Text>
          <Pressable onPress={goHome} style={styles.primaryButton} accessibilityRole="button">
            <Text style={styles.primaryButtonText}>← Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category.name }} />

      <FlatList
        data={categoryProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            <ProductCard product={item} onAdd={handleAdd} />
          </View>
        )}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Image source={{ uri: category.image }} style={styles.banner} resizeMode="cover" />
            <Text style={styles.kicker}>SHELF · {category.id.toUpperCase()}</Text>
            <Text style={styles.title}>{category.name}</Text>
            <View style={styles.countPill}>
              <Text style={styles.countText}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>This shelf is empty for now</Text>
            <Text style={styles.emptyBody}>
              {category.name} is a real category, but nothing has been stocked yet. New drops
              usually arrive at the start of each semester.
            </Text>
            <Pressable onPress={goHome} style={styles.secondaryButton} accessibilityRole="button">
              <Text style={styles.secondaryButtonText}>Browse other shelves</Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Palette.paper,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  // Each row holds two 50% cells; padding (not gap) keeps a lone last card the same width.
  row: {
    marginHorizontal: -Spacing.sm / 2 - 2,
    marginBottom: Spacing.md,
  },
  cell: {
    width: '50%',
    paddingHorizontal: Spacing.sm / 2 + 2,
  },

  // List header
  header: {
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.lg,
  },
  banner: {
    width: '100%',
    height: 140,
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
  countPill: {
    alignSelf: 'flex-start',
    marginTop: Spacing.sm,
    backgroundColor: Palette.highlighter,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: 3,
  },
  countText: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: '700',
    color: Palette.ink,
  },

  // Valid category, zero products
  empty: {
    padding: Spacing.xl,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Palette.inkFaint,
    borderRadius: 10,
    alignItems: 'center',
  },
  emptyTitle: {
    fontFamily: Fonts.serif,
    fontSize: 20,
    fontWeight: '700',
    color: Palette.ink,
    textAlign: 'center',
  },
  emptyBody: {
    fontSize: 14,
    lineHeight: 20,
    color: Palette.inkSoft,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  secondaryButton: {
    marginTop: Spacing.lg,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderWidth: 2,
    borderColor: Palette.ink,
    borderRadius: 8,
  },
  secondaryButtonText: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: '700',
    color: Palette.ink,
  },

  // Unknown category id
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xxl,
    backgroundColor: Palette.blush,
  },
  notFoundStamp: {
    borderWidth: 3,
    borderColor: Palette.margin,
    borderRadius: 8,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
    transform: [{ rotate: '-8deg' }],
  },
  notFoundStampText: {
    fontFamily: Fonts.mono,
    fontSize: 36,
    fontWeight: '700',
    letterSpacing: 4,
    color: Palette.margin,
  },
  notFoundTitle: {
    fontFamily: Fonts.serif,
    fontSize: 26,
    fontWeight: '700',
    color: Palette.ink,
    marginTop: Spacing.xl,
  },
  notFoundBody: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: Palette.inkSoft,
    marginTop: Spacing.sm,
  },
  primaryButton: {
    marginTop: Spacing.xl,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    backgroundColor: Palette.ink,
    borderRadius: 8,
  },
  primaryButtonText: {
    fontFamily: Fonts.mono,
    fontSize: 13,
    fontWeight: '700',
    color: Palette.paper,
  },
});
