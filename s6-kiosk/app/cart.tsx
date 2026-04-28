// Cart Screen
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useKioskStore, calculateTotals } from '../src/store/kioskStore';
import { COUPONS, t } from '../src/data/mockData';
import { colors, typography, spacing, borderRadius } from '../src/utils/theme';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../src/utils/helpers';

const { width, height } = Dimensions.get('window');
const isLandscape = width > height;

export default function CartScreen() {
  const router = useRouter();
  const cart = useKioskStore((state) => state.cart);
  const coupon = useKioskStore((state) => state.coupon);
  const setCoupon = useKioskStore((state) => state.setCoupon);
  const removeFromCart = useKioskStore((state) => state.removeFromCart);
  const updateCartItemQuantity = useKioskStore((state) => state.updateCartItemQuantity);
  const clearCart = useKioskStore((state) => state.clearCart);
  const orderType = useKioskStore((state) => state.orderType);
  const selectedTable = useKioskStore((state) => state.selectedTable);

  const [showCouponModal, setShowCouponModal] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');

  const totals = calculateTotals(cart, coupon);

  const handleApplyCoupon = () => {
    const found = COUPONS.find(c => c.code === couponCode.toUpperCase());
    if (found && found.valid) {
      setCoupon(found);
      setCouponError('');
      setShowCouponModal(false);
    } else {
      setCouponError(t('invalidCoupon', 'pt'));
    }
  };

  const handleRemoveCoupon = () => {
    setCoupon(null);
    setCouponCode('');
  };

  const handleCheckout = () => {
    router.push('/checkout');
  };

  if (cart.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.title}>{t('cart', 'pt')}</Text>
        </View>

        <View style={styles.emptyCart}>
          <Ionicons name="cart-outline" size={80} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>Seu carrinho está vazio</Text>
          <Text style={styles.emptySubtitle}>Adicione itens do cardápio para continuar</Text>
          <TouchableOpacity style={styles.browseButton} onPress={() => router.push('/catalog')}>
            <Text style={styles.browseButtonText}>Ver Cardápio</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>{t('cart', 'pt')}</Text>
        <TouchableOpacity style={styles.clearButton} onPress={clearCart}>
          <Text style={styles.clearButtonText}>Limpar</Text>
        </TouchableOpacity>
      </View>

      {/* Cart Items */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {cart.map((item) => (
          <View key={item.id} style={styles.cartItem}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.product.name.pt}</Text>
              
              {Object.entries(item.selectedModifiers).map(([groupId, modifiers]) => (
                modifiers.length > 0 && (
                  <Text key={groupId} style={styles.modifiersText}>
                    + {modifiers.map(m => m.name.pt).join(', ')}
                  </Text>
                )
              ))}
              
              <View style={styles.itemPriceRow}>
                <Text style={styles.itemPrice}>{formatCurrency(item.totalPrice)}</Text>
              </View>
            </View>

            <View style={styles.itemActions}>
              <View style={styles.quantityControl}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                >
                  <Ionicons name="remove" size={16} color={colors.primary} />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                >
                  <Ionicons name="add" size={16} color={colors.primary} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeFromCart(item.id)}
              >
                <Ionicons name="trash-outline" size={20} color={colors.error} />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Order Type Info */}
        <View style={styles.orderTypeInfo}>
          <Ionicons 
            name={orderType === 'dine-in' ? 'restaurant' : 'bag-handle'} 
            size={20} 
            color={colors.primary} 
          />
          <Text style={styles.orderTypeText}>
            {orderType === 'dine-in'
              ? (selectedTable ? `${t('deliveredAtTable', 'pt')} ${selectedTable.number}` : t('dineIn', 'pt'))
              : t('pickupAtCounter', 'pt')}
          </Text>
        </View>

        {/* Coupon Code */}
        <TouchableOpacity style={styles.couponSection} onPress={() => setShowCouponModal(true)}>
          <View style={styles.couponLeft}>
            <Ionicons name="pricetag-outline" size={20} color={colors.primary} />
            <Text style={styles.couponText}>
              {coupon ? coupon.code : t('addCoupon', 'pt')}
            </Text>
          </View>
          {coupon && (
            <TouchableOpacity onPress={handleRemoveCoupon}>
              <Ionicons name="close-circle" size={20} color={colors.error} />
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      </ScrollView>

      {/* Summary & Checkout */}
      <View style={styles.footer}>
        <View style={styles.summary}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>{t('subtotal', 'pt')}</Text>
            <Text style={styles.summaryValue}>{formatCurrency(totals.subtotal)}</Text>
          </View>
          
          {totals.discount > 0 && (
            <View style={[styles.summaryRow, styles.discountRow]}>
              <Text style={[styles.summaryLabel, styles.discountLabel]}>{t('discount', 'pt')}</Text>
              <Text style={[styles.summaryValue, styles.discountValue]}>- {formatCurrency(totals.discount)}</Text>
            </View>
          )}
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>{t('tax', 'pt')}</Text>
            <Text style={styles.summaryValue}>{formatCurrency(totals.tax)}</Text>
          </View>
          
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>{t('total', 'pt')}</Text>
            <Text style={styles.totalValue}>{formatCurrency(totals.total)}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
          <Text style={styles.checkoutButtonText}>{t('checkout', 'pt')}</Text>
        </TouchableOpacity>
      </View>

      {/* Coupon Modal */}
      <Modal
        visible={showCouponModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowCouponModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{t('addCoupon', 'pt')}</Text>
            
            <TextInput
              style={styles.couponInput}
              placeholder={t('enterCoupon', 'pt')}
              value={couponCode}
              onChangeText={setCouponCode}
              placeholderTextColor={colors.textMuted}
              autoCapitalize="characters"
            />

            {couponError && <Text style={styles.couponError}>{couponError}</Text>}

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowCouponModal(false)}
              >
                <Text style={styles.cancelButtonText}>{t('back', 'pt')}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.applyButton} onPress={handleApplyCoupon}>
                <Text style={styles.applyButtonText}>{t('apply', 'pt')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xxxl,
    paddingVertical: spacing.xxl,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: spacing.sm,
  },
  title: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  clearButton: {
    padding: spacing.sm,
  },
  clearButtonText: {
    fontSize: typography.fontSize.md,
    color: colors.error,
    fontWeight: typography.fontWeight.medium,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.xxl,
  },
  emptyCart: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.huge * 3,
  },
  emptyTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginTop: spacing.xl,
  },
  emptySubtitle: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  browseButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.huge,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    marginTop: spacing.xxl,
  },
  browseButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  modifiersText: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  itemPriceRow: {
    marginTop: spacing.xs,
  },
  itemPrice: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.offWhite,
    borderRadius: borderRadius.round,
    overflow: 'hidden',
  },
  quantityButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  quantityText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    minWidth: 32,
    textAlign: 'center',
  },
  removeButton: {
    padding: spacing.sm,
  },
  orderTypeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary + '10',
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  orderTypeText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary,
  },
  couponSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    marginTop: spacing.lg,
  },
  couponLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  couponText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary,
  },
  footer: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  summary: {
    marginBottom: spacing.xl,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  summaryLabel: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
  summaryValue: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  discountRow: {
    // Special styling for discount
  },
  discountLabel: {
    color: colors.success,
  },
  discountValue: {
    color: colors.success,
  },
  totalRow: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  totalLabel: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  totalValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  checkoutButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  checkoutButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
    textTransform: 'uppercase',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xxl,
    padding: spacing.xxl,
    width: '85%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.xl,
    textAlign: 'center',
  },
  couponInput: {
    backgroundColor: colors.offWhite,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    fontSize: typography.fontSize.lg,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  couponError: {
    fontSize: typography.fontSize.sm,
    color: colors.error,
    marginBottom: spacing.md,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: colors.lightGray,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  applyButton: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  applyButtonText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
});
