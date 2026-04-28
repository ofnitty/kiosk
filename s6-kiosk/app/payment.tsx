// Payment Screen - Card/PIX Payment Processing
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useKioskStore } from '../src/store/kioskStore';
import { t } from '../src/data/mockData';
import { colors, typography, spacing, borderRadius } from '../src/utils/theme';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');
const isLandscape = width > height;

export default function PaymentScreen() {
  const router = useRouter();
  const currentOrder = useKioskStore((state) => state.currentOrder);
  const setCurrentOrder = useKioskStore((state) => state.setCurrentOrder);
  
  const [paymentState, setPaymentState] = useState<'waiting' | 'processing' | 'success' | 'error'>('waiting');
  const scaleAnim = new Animated.Value(1);

  useEffect(() => {
    // Simulate payment processing
    if (paymentState === 'waiting') {
      const timer = setTimeout(() => {
        setPaymentState('processing');
        
        // Animate pulse
        Animated.loop(
          Animated.sequence([
            Animated.timing(scaleAnim, {
              toValue: 1.1,
              duration: 500,
              useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
              toValue: 1,
              duration: 500,
              useNativeDriver: true,
            }),
          ])
        ).start();

        // Simulate payment result after 3 seconds
        setTimeout(() => {
          const success = Math.random() > 0.2; // 80% success rate for demo
          setPaymentState(success ? 'success' : 'error');
          
          if (success && currentOrder) {
            setCurrentOrder({ ...currentOrder, status: 'confirmed', paymentMethod: 'card' });
          }
        }, 3000);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [paymentState]);

  const handleRetry = () => {
    setPaymentState('waiting');
  };

  const handleContinue = () => {
    router.push('/confirmation');
  };

  const renderContent = () => {
    switch (paymentState) {
      case 'waiting':
        return (
          <View style={styles.waitingContainer}>
            <Animated.View style={[styles.iconContainer, { transform: [{ scale: scaleAnim }] }]}>
              <Ionicons name="card" size={80} color={colors.primary} />
            </Animated.View>
            <Text style={styles.waitingTitle}>Aproxime seu cartão</Text>
            <Text style={styles.waitingSubtitle}>Insira ou aproxime seu cartão da máquina</Text>
            
            <View style={styles.instructions}>
              <View style={styles.instructionItem}>
                <Ionicons name="radio-button-on" size={20} color={colors.primary} />
                <Text style={styles.instructionText}>Aproxime o cartão do leitor</Text>
              </View>
              <View style={styles.instructionItem}>
                <Ionicons name="radio-button-on" size={20} color={colors.primary} />
                <Text style={styles.instructionText}>Insira o cartão se necessário</Text>
              </View>
              <View style={styles.instructionItem}>
                <Ionicons name="radio-button-on" size={20} color={colors.primary} />
                <Text style={styles.instructionText}>Digite sua senha no terminal</Text>
              </View>
            </View>
          </View>
        );

      case 'processing':
        return (
          <View style={styles.processingContainer}>
            <Animated.View style={[styles.iconContainer, { transform: [{ scale: scaleAnim }] }]}>
              <Ionicons name="hourglass" size={80} color={colors.warning} />
            </Animated.View>
            <Text style={styles.processingTitle}>{t('processing', 'pt')}</Text>
            <Text style={styles.processingSubtitle}>Aguarde, estamos processando seu pagamento</Text>
            
            <View style={styles.loadingBar}>
              <View style={styles.loadingFill} />
            </View>
          </View>
        );

      case 'success':
        return (
          <View style={styles.successContainer}>
            <View style={styles.successIcon}>
              <Ionicons name="checkmark-circle" size={100} color={colors.success} />
            </View>
            <Text style={styles.successTitle}>{t('paymentSuccess', 'pt')}</Text>
            <Text style={styles.successSubtitle}>Seu pagamento foi aprovado!</Text>
            
            <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
              <Text style={styles.continueButtonText}>Continuar</Text>
            </TouchableOpacity>
          </View>
        );

      case 'error':
        return (
          <View style={styles.errorContainer}>
            <View style={styles.errorIcon}>
              <Ionicons name="close-circle" size={100} color={colors.error} />
            </View>
            <Text style={styles.errorTitle}>{t('paymentFailed', 'pt')}</Text>
            <Text style={styles.errorSubtitle}>Não foi possível processar seu pagamento</Text>
            
            <View style={styles.errorButtons}>
              <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
                <Ionicons name="refresh" size={20} color={colors.white} />
                <Text style={styles.retryButtonText}>{t('tryAgain', 'pt')}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.cashierButton} onPress={handleContinue}>
                <Text style={styles.cashierButtonText}>Pagar no caixa</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Pagamento</Text>
        {currentOrder && (
          <Text style={styles.orderTotal}>Total: {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(currentOrder.total)}</Text>
        )}
      </View>

      {/* Content */}
      <View style={styles.content}>
        {renderContent()}
      </View>

      {/* Help Footer */}
      {(paymentState === 'waiting' || paymentState === 'processing') && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.helpButton}>
            <Ionicons name="help-circle-outline" size={24} color={colors.textSecondary} />
            <Text style={styles.helpText}>Precisa de ajuda?</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.attendantButton}>
            <Ionicons name="person" size={20} color={colors.primary} />
            <Text style={styles.attendantText}>{t('callAttendant', 'pt')}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.xxxl,
    paddingVertical: spacing.xxl,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  orderTotal: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.primary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xxl,
  },
  iconContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.offWhite,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  waitingContainer: {
    alignItems: 'center',
  },
  waitingTitle: {
    fontSize: typography.fontSize.heading,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  waitingSubtitle: {
    fontSize: typography.fontSize.lg,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.huge * 2,
  },
  instructions: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 400,
    gap: spacing.lg,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  instructionText: {
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
  },
  processingContainer: {
    alignItems: 'center',
  },
  processingTitle: {
    fontSize: typography.fontSize.heading,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  processingSubtitle: {
    fontSize: typography.fontSize.lg,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  loadingBar: {
    width: 200,
    height: 6,
    backgroundColor: colors.lightGray,
    borderRadius: borderRadius.round,
    overflow: 'hidden',
  },
  loadingFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '60%',
    backgroundColor: colors.warning,
  },
  successContainer: {
    alignItems: 'center',
  },
  successIcon: {
    marginBottom: spacing.xxl,
  },
  successTitle: {
    fontSize: typography.fontSize.heading,
    fontWeight: typography.fontWeight.bold,
    color: colors.success,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  successSubtitle: {
    fontSize: typography.fontSize.lg,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.huge,
  },
  continueButton: {
    backgroundColor: colors.success,
    paddingHorizontal: spacing.huge * 2,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  continueButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
    textTransform: 'uppercase',
  },
  errorContainer: {
    alignItems: 'center',
  },
  errorIcon: {
    marginBottom: spacing.xxl,
  },
  errorTitle: {
    fontSize: typography.fontSize.heading,
    fontWeight: typography.fontWeight.bold,
    color: colors.error,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  errorSubtitle: {
    fontSize: typography.fontSize.lg,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.huge,
  },
  errorButtons: {
    gap: spacing.md,
    width: '100%',
    maxWidth: 300,
  },
  retryButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    gap: spacing.md,
  },
  retryButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
    textTransform: 'uppercase',
  },
  cashierButton: {
    backgroundColor: colors.lightGray,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  cashierButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xxxl,
    paddingVertical: spacing.xl,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  helpText: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
  attendantButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary + '10',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
  },
  attendantText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.primary,
  },
});
