// Order Confirmation Screen
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useKioskStore } from '../src/store/kioskStore';
import { t } from '../src/data/mockData';
import { colors, typography, spacing, borderRadius } from '../src/utils/theme';
import { Ionicons } from '@expo/vector-icons';
import { formatCurrency } from '../src/utils/helpers';

const { width, height } = Dimensions.get('window');
const isLandscape = width > height;

export default function ConfirmationScreen() {
  const router = useRouter();
  const currentOrder = useKioskStore((state) => state.currentOrder);
  const clearCart = useKioskStore((state) => state.clearCart);
  const setCurrentOrder = useKioskStore((state) => state.setCurrentOrder);
  const setOrderType = useKioskStore((state) => state.setOrderType);
  const setSelectedTable = useKioskStore((state) => state.setSelectedTable);
  const setCoupon = useKioskStore((state) => state.setCoupon);

  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    // Countdown to return to home
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          handleNewOrder();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleNewOrder = () => {
    clearCart();
    setCurrentOrder(null);
    setOrderType(null);
    setSelectedTable(null);
    setCoupon(null);
    router.push('/');
  };

  if (!currentOrder) {
    return (
      <View style={styles.container}>
        <Text>Pedido não encontrado</Text>
        <TouchableOpacity style={styles.homeButton} onPress={handleNewOrder}>
          <Text style={styles.homeButtonText}>Voltar ao início</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Success Icon */}
        <View style={styles.successIconContainer}>
          <View style={styles.successCircle}>
            <Ionicons name="checkmark" size={60} color={colors.white} />
          </View>
        </View>

        {/* Title */}
        <Text style={styles.title}>{t('orderConfirmed', 'pt')}</Text>
        
        {/* Order Number */}
        <View style={styles.orderNumberContainer}>
          <Text style={styles.orderNumberLabel}>{t('orderNumber', 'pt')}</Text>
          <Text style={styles.orderNumber}>{currentOrder.number}</Text>
        </View>

        {/* Delivery Info */}
        <View style={styles.deliveryInfo}>
          {currentOrder.orderType === 'dine-in' ? (
            <>
              <Ionicons name="restaurant" size={32} color={colors.primary} />
              <Text style={styles.deliveryText}>
                {t('deliveredAtTable', 'pt')} {currentOrder.tableId ? 'sua mesa' : ''}
              </Text>
              {currentOrder.tableId && (
                <Text style={styles.tableNumber}>Mesa identificada no sistema</Text>
              )}
            </>
          ) : (
            <>
              <Ionicons name="bag-handle" size={32} color={colors.success} />
              <Text style={styles.deliveryText}>{t('pickupAtCounter', 'pt')}</Text>
              {currentOrder.pickupNumber && (
                <Text style={styles.pickupNumber}>Senha: <Text style={styles.pickupNumberValue}>{currentOrder.pickupNumber}</Text></Text>
              )}
            </>
          )}
        </View>

        {/* Order Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Resumo do Pedido</Text>
          
          <View style={styles.itemsSummary}>
            {currentOrder.items.map((item) => (
              <View key={item.id} style={styles.summaryItem}>
                <Text style={styles.summaryItemQuantity}>{item.quantity}x</Text>
                <Text style={styles.summaryItemName}>{item.product.name.pt}</Text>
                <Text style={styles.summaryItemPrice}>{formatCurrency(item.totalPrice)}</Text>
              </View>
            ))}
          </View>

          <View style={styles.summaryTotals}>
            <View style={styles.summaryTotalRow}>
              <Text style={styles.summaryTotalLabel}>{t('total', 'pt')}</Text>
              <Text style={styles.summaryTotalValue}>{formatCurrency(currentOrder.total)}</Text>
            </View>
            <View style={styles.summaryTotalRow}>
              <Text style={styles.summaryTotalLabel}>Pagamento</Text>
              <Text style={styles.summaryTotalValue}>
                {currentOrder.paymentMethod === 'cashier' ? 'No caixa' : 
                 currentOrder.paymentMethod === 'card' ? 'Cartão' : 'PIX'}
              </Text>
            </View>
          </View>
        </View>

        {/* Additional Info */}
        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color={colors.primary} />
          <Text style={styles.infoText}>
            {currentOrder.status === 'payment_pending'
              ? 'Dirija-se ao caixa para finalizar o pagamento.'
              : 'Seu pedido já foi enviado para a cozinha.'}
          </Text>
        </View>

        {/* QR Code for Receipt (Mock) */}
        <View style={styles.qrCodeContainer}>
          <View style={styles.qrCode}>
            <Ionicons name="qr-code" size={100} color={colors.textPrimary} />
          </View>
          <Text style={styles.qrCodeText}>Escaneie para receber seu recibo</Text>
        </View>
      </ScrollView>

      {/* Footer Actions */}
      <View style={styles.footer}>
        <View style={styles.countdownContainer}>
          <Text style={styles.countdownText}>Novo pedido em:</Text>
          <View style={styles.countdownCircle}>
            <Text style={styles.countdownValue}>{countdown}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.newOrderButton} onPress={handleNewOrder}>
          <Ionicons name="add-circle" size={24} color={colors.white} />
          <Text style={styles.newOrderButtonText}>{t('newOrder', 'pt')}</Text>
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
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.xxl,
    alignItems: 'center',
  },
  successIconContainer: {
    marginTop: spacing.huge,
    marginBottom: spacing.xl,
  },
  successCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: typography.fontSize.heading,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  orderNumberContainer: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.xxxl,
    paddingVertical: spacing.xl,
    borderRadius: borderRadius.xl,
    marginBottom: spacing.xxl,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    minWidth: 200,
    alignItems: 'center',
  },
  orderNumberLabel: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  orderNumber: {
    fontSize: typography.fontSize.giant,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.xl,
    borderRadius: borderRadius.xl,
    marginBottom: spacing.xxl,
    gap: spacing.lg,
  },
  deliveryText: {
    flex: 1,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  tableNumber: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
  pickupNumber: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  pickupNumberValue: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.success,
  },
  summaryCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    width: '100%',
    marginBottom: spacing.xl,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  itemsSummary: {
    marginBottom: spacing.lg,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  summaryItemQuantity: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginRight: spacing.md,
    minWidth: 30,
  },
  summaryItemName: {
    flex: 1,
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
  },
  summaryItemPrice: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  summaryTotals: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.lg,
  },
  summaryTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  summaryTotalLabel: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
  summaryTotalValue: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary + '10',
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    width: '100%',
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  infoText: {
    flex: 1,
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
  },
  qrCodeContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  qrCode: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  qrCodeText: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
  footer: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.xl,
    paddingBottom: spacing.xxl,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  countdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  countdownText: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
  countdownCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countdownValue: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  newOrderButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.huge,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    gap: spacing.md,
  },
  newOrderButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
    textTransform: 'uppercase',
  },
});
