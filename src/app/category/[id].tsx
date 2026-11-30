import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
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
    showAlert('Cart coming soon', `${product.name} (${product.quantity}) will be addable once the cart is ready.`);
  };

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
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.kicker}>SHELF · {category.id.toUpperCase()}</Text>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.count}>
            {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'} on this shelf
          </Text>

          {categoryProducts.length === 0 && (
            <Text style={styles.emptyText}>Nothing on this shelf yet.</Text>
          )}

          <View style={styles.grid}>
            {categoryProducts.map((product) => (
              <View key={product.id} style={styles.gridCell}>
                <ProductCard product={product} onAdd={handleAdd} />
              </View>
            ))}
          </View>
        </ScrollView>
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
    padding: Spacing.lg,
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
    fontSize: 30,
    fontWeight: '700',
    color: Palette.ink,
    marginTop: Spacing.xs,
  },
  count: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    color: Palette.inkSoft,
    marginTop: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  emptyText: {
    fontSize: 15,
    color: Palette.inkSoft,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xs,
  },
  gridCell: {
    width: '50%',
    paddingHorizontal: Spacing.xs,
    paddingBottom: Spacing.md,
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
