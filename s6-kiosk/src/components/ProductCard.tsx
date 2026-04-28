import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { theme } from '@/theme';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  const [isPressed, setIsPressed] = useState(false);

  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const discountPercentage = hasDiscount 
    ? Math.round(((product.price - product.salePrice!) / product.price) * 100)
    : 0;

  return (
    <TouchableOpacity
      style={[
        styles.container,
        isPressed && styles.pressed,
      ]}
      onPress={onPress}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      activeOpacity={0.9}
    >
      {hasDiscount && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>-{discountPercentage}%</Text>
        </View>
      )}
      
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={[
            styles.image,
            isPressed && styles.imageZoom,
          ]}
          resizeMode="cover"
        />
      </View>
      
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        {product.description && (
          <Text style={styles.description} numberOfLines={2}>
            {product.description}
          </Text>
        )}
        
        <View style={styles.priceContainer}>
          {hasDiscount && (
            <Text style={styles.oldPrice}>
              R$ {product.price.toFixed(2).replace('.', ',')}
            </Text>
          )}
          <Text style={styles.price}>
            R$ {(hasDiscount ? product.salePrice! : product.price).toFixed(2).replace('.', ',')}
          </Text>
        </View>
        
        {product.hasCustomization && (
          <View style={styles.customizationIndicator}>
            <Text style={styles.customizationText}>Personalizável</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  pressed: {
    transform: [{ scale: 0.98 }],
  },
  discountBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    zIndex: 10,
    backgroundColor: theme.colors.error,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  discountText: {
    color: theme.colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    overflow: 'hidden',
    backgroundColor: theme.colors.background,
  },
  image: {
    width: '100%',
    height: '100%',
    transitionProperty: 'transform',
    transitionDuration: '200ms',
  },
  imageZoom: {
    transform: [{ scale: 1.05 }],
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginBottom: 12,
    lineHeight: 18,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  oldPrice: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  customizationIndicator: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  customizationText: {
    fontSize: 12,
    color: theme.colors.secondary,
    fontWeight: '600',
  },
});
