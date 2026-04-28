// Checkout Screen - Order Review & Payment Method Selection
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useKioskStore, calculateTotals } from '../src/store/kioskStore';
import { t } from '../src/data/mockData';
import { colors, typography, spacing, borderRadius } from '../src/utils/theme';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../src/utils/helpers';

const { width, height } = Dimensions.get('window');
const isLandscape = width > height;

export default function CheckoutScreen() {
  const router = useRouter();
  const cart = useKioskStore((state) => state.cart);
  const coupon = useKioskStore((state) => state.coupon);
  const orderType = useKioskStore((state) => state.orderType);
  const selectedTable = useKioskStore((state) => state.selectedTable);
  const setCurrentOrder = useKioskStore((state) => state.setCurrentOrder);
  const clearCart = useKioskStore((state) => state.clearCart);

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'cashier' | 'card' | 'pix'>('cashier');

  const totals = calculateTotals(cart, coupon);

  const paymentMethods = [
    {
      id: 'cashier',
      icon: 'person' as const,
      title: t('payAtCashier', 'pt'),
      description: 'Pague no caixa após finalizar o pedido',
    },
    {
      id: 'card',
      icon: 'card' as const,
      title: t('payAtKiosk', 'pt'),
      description: 'Cartão de crédito ou débito na máquina',
    },
    {
      id: 'pix',
      icon: 'qr-code' as const,
      title: t('pixPayment', 'pt'),
      description: 'Escaneie o QR Code para pagar',
    },
  ];

  const handleConfirmOrder = () => {
    // Create order object
    const order = {
      id: `order-${Date.now()}`,
      number: `#${Math.floor(Math.random() * 9000) + 1000}`,
      items: cart,
      orderType: orderType || 'takeout',
      tableId: selectedTable?.id,
      pickupNumber: orderType === 'takeout' ? `${Math.floor(Math.random() * 900) + 100}` : undefined,
      subtotal: totals.subtotal,
      discount: totals.discount,
      tax: totals.tax,
      total: totals.total,
      couponCode: coupon?.code,
      paymentMethod: selectedPaymentMethod,
      status: selectedPaymentMethod === 'cashier' ? 'payment_pending' : 'confirmed',
      createdAt: new Date(),
    };

    setCurrentOrder(order);
    
    if (selectedPaymentMethod === 'cashier') {
      router.push('/confirmation');
    } else {
      router.push('/payment');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>{t('reviewOrder', 'pt')}</Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Order Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Ionicons name="receipt" size={24} color={colors.primary} />
            <Text style={styles.summaryTitle}>Resumo do Pedido</Text>
          </View>

          <View style={styles.orderInfo}>
            <View style={styles.infoRow}>
              <Ionicons 
                name={orderType === 'dine-in' ? 'restaurant' : 'bag-handle'} 
                size={20} 
                color={colors.textSecondary} 
              />
              <Text style={styles.infoText}>
                {orderType === 'dine-in' 
                  ? (selectedTable ? `${t('deliveredAtTable', 'pt')} ${selectedTable.number}` : t('dineIn', 'pt'))
                  : t('pickupAtCounter', 'pt')}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="list" size={20} color={colors.textSecondary} />
              <Text style={styles.infoText}>{cart.length} {cart.length === 1 ? 'item' : 'itens'}</Text>
            </View>
          </View>

          {/* Items List */}
          <View style={styles.itemsList}>
            {cart.map((item, index) => (
              <View key={item.id} style={[
                styles.itemRow,
                index < cart.length - 1 && styles.itemRowBorder,
              ]}>
                <View style={styles.itemLeft}>
                  <Text style={styles.itemQuantity}>{item.quantity}x</Text>
                  <Text style={styles.itemName}>{item.product.name.pt}</Text>
                </View>
                <Text style={styles.itemPrice}>{formatCurrency(item.totalPrice)}</Text>
              </View>
            ))}
          </View>

          {/* Totals */}
          <View style={styles.totals}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>{t('subtotal', 'pt')}</Text>
              <Text style={styles.totalValue}>{formatCurrency(totals.subtotal)}</Text>
            </View>
            
            {totals.discount > 0 && (
              <View style={styles.totalRow}>
                <Text style={[styles.totalLabel, styles.discountLabel]}>{t('discount', 'pt')}</Text>
                <Text style={[styles.totalValue, styles.discountValue]}>- {formatCurrency(totals.discount)}</Text>
              </View>
            )}
            
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>{t('tax', 'pt')}</Text>
              <Text style={styles.totalValue}>{formatCurrency(totals.tax)}</Text>
            </View>
            
            <View style={[styles.totalRow, styles.grandTotalRow]}>
              <Text style={styles.grandTotalLabel}>{t('total', 'pt')}</Text>
              <Text style={styles.grandTotalValue}>{formatCurrency(totals.total)}</Text>
            </View>
          </View>
        </View>

        {/* Payment Methods */}
        <View style={styles.paymentSection}>
          <Text style={styles.sectionTitle}>{t('paymentMethod', 'pt')}</Text>
          
          <View style={styles.paymentMethods}>
            {paymentMethods.map((method) => (
              <TouchableOpacity
                key={method.id}
                style={[
                  styles.paymentCard,
                  selectedPaymentMethod === method.id && styles.paymentCardSelected,
                ]}
                onPress={() => setSelectedPaymentMethod(method.id as typeof selectedPaymentMethod)}
              >
                <View style={styles.paymentIconContainer}>
                  <Ionicons 
                    name={method.icon} 
                    size={28} 
                    color={selectedPaymentMethod === method.id ? colors.white : colors.primary} 
                  />
                </View>
                
                <View style={styles.paymentInfo}>
                  <Text style={[
                    styles.paymentTitle,
                    selectedPaymentMethod === method.id && styles.paymentTitleSelected,
                  ]}>
                    {method.title}
                  </Text>
                  <Text style={styles.paymentDescription}>{method.description}</Text>
                </View>

                <View style={[
                  styles.radioButton,
                  selectedPaymentMethod === method.id && styles.radioButtonSelected,
                ]}>
                  {selectedPaymentMethod === method.id && (
                    <Ionicons name="checkmark" size={16} color={colors.white} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Spacer for button */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Confirm Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmOrder}>
          <Ionicons name="checkmark-circle" size={24} color={colors.white} />
          <Text style={styles.confirmButtonText}>{t('confirm', 'pt')}</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xxxl,
    paddingVertical: spacing.xxl,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: spacing.sm,
    marginRight: spacing.lg,
  },
  title: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.xxl,
  },
  summaryCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    marginBottom: spacing.xxl,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  summaryTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  orderInfo: {
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  infoText: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
  itemsList: {
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    paddingTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  itemRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  itemQuantity: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    minWidth: 30,
  },
  itemName: {
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
    flex: 1,
  },
  itemPrice: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  totals: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.lg,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  totalLabel: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
  totalValue: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  discountLabel: {
    color: colors.success,
  },
  discountValue: {
    color: colors.success,
  },
  grandTotalRow: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  grandTotalLabel: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  grandTotalValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  paymentSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  paymentMethods: {
    gap: spacing.md,
  },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  paymentCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  paymentIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: colors.offWhite,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.lg,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  paymentTitleSelected: {
    color: colors.primary,
  },
  paymentDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.mediumGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  confirmButton: {
    backgroundColor: colors.success,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    gap: spacing.md,
  },
  confirmButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
    textTransform: 'uppercase',
  },
});
