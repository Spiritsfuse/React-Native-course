import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts, Palette, Spacing } from '@/constants/theme';
import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

// One reusable card for every product. The parent decides what ADD does.
export default function ProductCard({ product, onAdd }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.imageFrame}>
        {imageFailed ? (
          <View style={styles.fallback}>
            <Text style={styles.fallbackText}>{product.name.charAt(0)}</Text>
          </View>
        ) : (
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel={product.name}
            onError={() => setImageFailed(true)}
          />
        )}
        <View style={styles.qtyTag}>
          <Text style={styles.qtyText}>{product.quantity}</Text>
        </View>
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable
          onPress={() => onAdd(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
          style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Palette.card,
    borderWidth: 2,
    borderBottomWidth: 5,
    borderColor: Palette.ink,
    borderRadius: 12,
    padding: Spacing.sm,
  },
  imageFrame: {
    width: '100%',
    aspectRatio: 1,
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
    backgroundColor: Palette.mint,
  },
  fallbackText: {
    fontFamily: Fonts.serif,
    fontSize: 36,
    fontWeight: '700',
    color: Palette.ink,
  },
  qtyTag: {
    position: 'absolute',
    left: Spacing.xs,
    bottom: Spacing.xs,
    backgroundColor: Palette.highlighter,
    borderWidth: 1,
    borderColor: Palette.ink,
    borderRadius: 3,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
  },
  qtyText: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    fontWeight: '700',
    color: Palette.ink,
  },
  name: {
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '600',
    color: Palette.ink,
    marginTop: Spacing.sm,
    minHeight: 38,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Palette.rule,
    borderStyle: 'dashed',
  },
  price: {
    fontFamily: Fonts.mono,
    fontSize: 16,
    fontWeight: '700',
    color: Palette.ink,
  },
  addButton: {
    paddingVertical: 6,
    paddingHorizontal: Spacing.md,
    borderWidth: 2,
    borderColor: Palette.margin,
    borderRadius: 6,
  },
  addButtonPressed: {
    backgroundColor: Palette.highlighter,
  },
  addText: {
    fontFamily: Fonts.mono,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    color: Palette.margin,
  },
});
