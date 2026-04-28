// Catalog Screen - Main Menu Display
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { CATEGORIES, PRODUCTS, t } from '../src/data/mockData';
import { useKioskStore } from '../src/store/kioskStore';
import { colors, typography, spacing, borderRadius } from '../src/utils/theme';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency, getDiscountLabel } from '../src/utils/helpers';

const { width, height } = Dimensions.get('window');
const isLandscape = width > height;

export default function CatalogScreen() {
  const router = useRouter();
  const cart = useKioskStore((state) => state.cart);
  const orderType = useKioskStore((state) => state.orderType);
  const selectedTable = useKioskStore((state) => state.selectedTable);
  const [selectedCategory, setSelectedCategory] = useState('highlights');

  const filteredProducts = selectedCategory === 'highlights'
    ? PRODUCTS.filter(p => p.isFeatured || p.isPromotion)
    : PRODUCTS.filter(p => p.categoryId === selectedCategory);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleProductPress = (product: typeof PRODUCTS[0]) => {
    router.push({
      pathname: '/product-detail',
      params: { productId: product.id },
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <View>
            <Text style={styles.headerTitle}>Cardápio</Text>
            <Text style={styles.headerSubtitle}>
              {orderType === 'dine-in' 
                ? (selectedTable ? `Mesa ${selectedTable.number}` : 'Para mesa')
                : 'Para levar'}
            </Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.helpButton}>
            <Ionicons name="help-circle-outline" size={24} color={colors.textSecondary} />
            <Text style={styles.helpText}>{t('help', 'pt')}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.cartButton}
            onPress={() => router.push('/cart')}
          >
            <View style={styles.cartIconContainer}>
              <Ionicons name="cart" size={24} color={colors.white} />
              {cartItemCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartItemCount}</Text>
                </View>
              )}
            </View>
            <Text style={styles.cartText}>{t('cart', 'pt')}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.content, isLandscape && styles.landscapeContent]}>
        {/* Categories Sidebar (Landscape) or Top Bar (Portrait) */}
        {!isLandscape ? (
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesHorizontal}
            contentContainerStyle={styles.categoriesHorizontalContent}
          >
            {CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryChip,
                  selectedCategory === category.id && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(category.id)}
              >
                <Ionicons 
                  name={getCategoryIcon(category.icon)} 
                  size={18} 
                  color={selectedCategory === category.id ? colors.white : colors.primary} 
                />
                <Text 
                  style={[
                    styles.categoryChipText,
                    selectedCategory === category.id && styles.categoryChipTextActive,
                  ]}
                >
                  {category.name.pt}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        ) : (
          <ScrollView style={styles.categoriesSidebar}>
            {CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryItem,
                  selectedCategory === category.id && styles.categoryItemActive,
                ]}
                onPress={() => setSelectedCategory(category.id)}
              >
                <Ionicons 
                  name={getCategoryIcon(category.icon)} 
                  size={20} 
                  color={selectedCategory === category.id ? colors.white : colors.primary} 
                />
                <Text 
                  style={[
                    styles.categoryItemText,
                    selectedCategory === category.id && styles.categoryItemTextActive,
                  ]}
                >
                  {category.name.pt}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Products Grid */}
        <ScrollView style={styles.productsScroll}>
          <View style={styles.productsGrid}>
            {filteredProducts.map((product) => (
              <TouchableOpacity
                key={product.id}
                style={styles.productCard}
                onPress={() => handleProductPress(product)}
                activeOpacity={0.9}
              >
                <View style={styles.productImageContainer}>
                  <Image source={{ uri: product.image }} style={styles.productImage} />
                  {getDiscountLabel(product, 'pt') && (
                    <View style={styles.discountTag}>
                      <Text style={styles.discountTagText}>{getDiscountLabel(product, 'pt')}</Text>
                    </View>
                  )}
                  {!product.available && (
                    <View style={styles.unavailableOverlay}>
                      <Text style={styles.unavailableText}>Indisponível</Text>
                    </View>
                  )}
                </View>
                
                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={2}>
                    {product.name.pt}
                  </Text>
                  <Text style={styles.productDescription} numberOfLines={2}>
                    {product.description.pt}
                  </Text>
                  
                  <View style={styles.priceRow}>
                    {product.oldPrice && (
                      <Text style={styles.oldPrice}>
                        {formatCurrency(product.oldPrice)}
                      </Text>
                    )}
                    <Text style={styles.price}>
                      {formatCurrency(product.price)}
                    </Text>
                  </View>
                </View>

                <View style={styles.addButton}>
                  <Ionicons name="add-circle" size={24} color={colors.primary} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

function getCategoryIcon(iconName: string): keyof typeof Ionicons.glyphMap {
  const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
    star: 'star',
    package: 'cube',
    beef: 'restaurant',
    pizza: 'pizza',
    utensils: 'utensils',
    fries: 'fast-food',
    drink: 'wine',
    'ice-cream': 'ice-cream',
    coffee: 'cafe',
    tag: 'pricetag',
  };
  return iconMap[iconName] || 'ellipse';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xxxl,
    paddingVertical: spacing.xl,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: spacing.sm,
    marginRight: spacing.md,
  },
  headerTitle: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.offWhite,
    borderRadius: borderRadius.round,
  },
  helpText: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    fontWeight: typography.fontWeight.medium,
  },
  cartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    gap: spacing.sm,
  },
  cartIconContainer: {
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
  },
  cartBadgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  cartText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.white,
  },
  content: {
    flex: 1,
    flexDirection: 'column',
  },
  landscapeContent: {
    flexDirection: 'row',
  },
  categoriesHorizontal: {
    maxHeight: 70,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  categoriesHorizontalContent: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.offWhite,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.round,
    gap: spacing.sm,
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
  },
  categoryChipText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary,
  },
  categoryChipTextActive: {
    color: colors.white,
  },
  categoriesSidebar: {
    width: 200,
    backgroundColor: colors.surface,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    paddingVertical: spacing.lg,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  categoryItemActive: {
    backgroundColor: colors.primary,
  },
  categoryItemText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.textPrimary,
  },
  categoryItemTextActive: {
    color: colors.white,
  },
  productsScroll: {
    flex: 1,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: spacing.xl,
    gap: spacing.lg,
  },
  productCard: {
    width: isLandscape ? 240 : (width - spacing.xl * 3) / 2,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  productImageContainer: {
    height: 160,
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  discountTag: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    backgroundColor: colors.discount,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  discountTagText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  unavailableOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  unavailableText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  productInfo: {
    padding: spacing.lg,
  },
  productName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  productDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  oldPrice: {
    fontSize: typography.fontSize.sm,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  price: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  addButton: {
    position: 'absolute',
    bottom: spacing.lg,
    right: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.round,
    padding: spacing.xs,
  },
});
