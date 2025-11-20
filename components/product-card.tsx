import { memo } from 'react';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Product } from '@/context/ProductContext';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type ProductCardProps = {
  product: Product;
  onRemove?: (id: string) => void;
};

function ProductCardComponent({ product, onRemove }: ProductCardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const hasImage = Boolean(product.imageUri);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: Colors[colorScheme].surface,
          borderColor: Colors[colorScheme].border,
          shadowColor: '#000000',
        },
      ]}>
      <View style={[styles.thumbnail, { backgroundColor: Colors[colorScheme].surfaceMuted }]}>
        {hasImage ? (
          <Image source={{ uri: product.imageUri }} style={styles.image} contentFit="cover" />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons name="image-outline" size={22} color={Colors[colorScheme].muted} />
          </View>
        )}
      </View>
      <View style={styles.meta}>
        <ThemedText type="defaultSemiBold" style={styles.name}>
          {product.name}
        </ThemedText>
        <ThemedText style={styles.price} lightColor={Colors[colorScheme].tint} darkColor={Colors[colorScheme].tint}>
          ${product.price.toFixed(2)}
        </ThemedText>
        <ThemedText style={styles.timestamp} lightColor={Colors[colorScheme].muted} darkColor={Colors[colorScheme].muted}>
          Added just now
        </ThemedText>
      </View>
      {onRemove ? (
        <Pressable
          accessibilityLabel={`Remove ${product.name}`}
          onPress={() => onRemove(product.id)}
          style={({ pressed }) => [
            styles.removeButton,
            {
              backgroundColor: pressed ? Colors[colorScheme].surfaceMuted : 'transparent',
            },
          ]}>
          <Ionicons name="trash-outline" size={18} color={Colors[colorScheme].muted} />
        </Pressable>
      ) : null}
    </View>
  );
}

export const ProductCard = memo(ProductCardComponent);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 12,
    gap: 12,
    alignItems: 'center',
  },
  thumbnail: {
    height: 64,
    width: 64,
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    height: '100%',
    width: '100%',
    borderRadius: 12,
  },
  placeholder: {
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  meta: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 16,
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
  },
  timestamp: {
    fontSize: 12,
  },
  removeButton: {
    padding: 8,
    borderRadius: 999,
  },
});

