// Product Detail & Customization Screen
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
import { useRouter, useLocalSearchParams } from 'expo-router';
import { PRODUCTS, t } from '../src/data/mockData';
import { useKioskStore } from '../src/store/kioskStore';
import { colors, typography, spacing, borderRadius } from '../src/utils/theme';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency, calculateProductTotal } from '../src/utils/helpers';
import type { Modifier } from '../src/types';

const { width, height } = Dimensions.get('window');
const isLandscape = width > height;

export default function ProductDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ productId: string }>();
  const addToCart = useKioskStore((state) => state.addToCart);
  
  const product = PRODUCTS.find(p => p.id === params.productId);
  
  const [quantity, setQuantity] = useState(1);
  const [selectedModifiers, setSelectedModifiers] = useState<Record<string, Modifier[]>>({});

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Produto não encontrado</Text>
      </View>
    );
  }

  const handleModifierSelect = (groupId: string, modifier: Modifier, groupType: 'single' | 'multiple') => {
    setSelectedModifiers(prev => {
      const current = prev[groupId] || [];
      
      if (groupType === 'single') {
        // Single selection - replace
        if (current.find(m => m.id === modifier.id)) {
          return { ...prev, [groupId]: [] };
        }
        return { ...prev, [groupId]: [modifier] };
      } else {
        // Multiple selection - toggle
        if (current.find(m => m.id === modifier.id)) {
          return { ...prev, [groupId]: current.filter(m => m.id !== modifier.id) };
        }
        return { ...prev, [groupId]: [...current, modifier] };
      }
    });
  };

  const handleIncrement = () => setQuantity(q => q + 1);
  const handleDecrement = () => setQuantity(q => Math.max(1, q - 1));

  const itemTotal = calculateProductTotal(product, selectedModifiers);
  const totalPrice = itemTotal * quantity;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedModifiers);
    router.back();
  };

  // Check if all required modifiers are selected
  const canAddToCart = product.modifierGroups?.every(group => {
    if (!group.required) return true;
    const selected = selectedModifiers[group.id] || [];
    return selected.length > 0;
  }) ?? true;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image }} style={styles.productImage} />
        </View>

        {/* Product Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.productName}>{product.name.pt}</Text>
          <Text style={styles.productDescription}>{product.description.pt}</Text>
          
          <View style={styles.priceRow}>
            {product.oldPrice && (
              <Text style={styles.oldPrice}>{formatCurrency(product.oldPrice)}</Text>
            )}
            <Text style={styles.basePrice}>{formatCurrency(product.price)}</Text>
          </View>
        </View>

        {/* Modifier Groups */}
        {product.modifierGroups?.map((group) => (
          <View key={group.id} style={styles.modifierSection}>
            <View style={styles.modifierHeader}>
              <View>
                <Text style={styles.modifierTitle}>{group.name.pt}</Text>
                <Text style={styles.modifierSubtitle}>
                  {group.required ? t('required', 'pt') : t('optional', 'pt')}
                  {group.type === 'multiple' && group.max && ` • Máx ${group.max}`}
                </Text>
              </View>
            </View>

            <View style={styles.modifiersList}>
              {group.modifiers.map((modifier) => {
                const isSelected = (selectedModifiers[group.id] || []).find(m => m.id === modifier.id);
                
                return (
                  <TouchableOpacity
                    key={modifier.id}
                    style={[
                      styles.modifierCard,
                      isSelected && styles.modifierCardSelected,
                    ]}
                    onPress={() => handleModifierSelect(group.id, modifier, group.type)}
                  >
                    <View style={styles.modifierLeft}>
                      <View style={[
                        styles.radioButton,
                        isSelected && styles.radioButtonSelected,
                      ]}>
                        {isSelected && <Ionicons name="checkmark" size={14} color={colors.white} />}
                      </View>
                      <Text style={styles.modifierName}>{modifier.name.pt}</Text>
                    </View>
                    
                    <Text style={[
                      styles.modifierPrice,
                      modifier.included && styles.modifierIncluded,
                    ]}>
                      {modifier.included 
                        ? t('included', 'pt')
                        : modifier.price > 0 
                          ? formatCurrency(modifier.price)
                          : 'Grátis'
                      }
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ))}

        {/* Spacer for bottom bar */}
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.quantityControl}>
          <TouchableOpacity style={styles.quantityButton} onPress={handleDecrement}>
            <Ionicons name="remove" size={20} color={colors.primary} />
          </TouchableOpacity>
          <Text style={styles.quantityText}>{quantity}</Text>
          <TouchableOpacity style={styles.quantityButton} onPress={handleIncrement}>
            <Ionicons name="add" size={20} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatCurrency(totalPrice)}</Text>
        </View>

        <TouchableOpacity
          style={[styles.addButton, !canAddToCart && styles.addButtonDisabled]}
          onPress={handleAddToCart}
          disabled={!canAddToCart}
        >
          <Text style={styles.addButtonText}>{t('addToOrder', 'pt')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  content: {
    flex: 1,
  },
  imageContainer: {
    height: isLandscape ? 300 : 350,
    backgroundColor: colors.lightGray,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  infoContainer: {
    padding: spacing.xxl,
    backgroundColor: colors.surface,
    borderBottomLeftRadius: borderRadius.xxl,
    borderBottomRightRadius: borderRadius.xxl,
    marginTop: -20,
  },
  productName: {
    fontSize: typography.fontSize.heading,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  productDescription: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    lineHeight: 24,
    marginBottom: spacing.lg,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  oldPrice: {
    fontSize: typography.fontSize.md,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  basePrice: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  modifierSection: {
    marginTop: spacing.xxl,
    backgroundColor: colors.surface,
    marginHorizontal: spacing.xl,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
  },
  modifierHeader: {
    marginBottom: spacing.lg,
  },
  modifierTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  modifierSubtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  modifiersList: {
    gap: spacing.md,
  },
  modifierCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.offWhite,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  modifierCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  modifierLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.mediumGray,
    marginRight: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  modifierName: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.textPrimary,
    flex: 1,
  },
  modifierPrice: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.primary,
  },
  modifierIncluded: {
    color: colors.success,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: spacing.xxl,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.offWhite,
    borderRadius: borderRadius.round,
    overflow: 'hidden',
  },
  quantityButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  quantityText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    minWidth: 40,
    textAlign: 'center',
  },
  totalContainer: {
    flex: 1,
    marginLeft: spacing.xl,
  },
  totalLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
  totalValue: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.huge,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    marginLeft: spacing.lg,
  },
  addButtonDisabled: {
    backgroundColor: colors.mediumGray,
    opacity: 0.5,
  },
  addButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
    textTransform: 'uppercase',
  },
});
