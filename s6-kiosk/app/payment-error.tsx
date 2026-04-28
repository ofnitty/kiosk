import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { XCircle, RefreshCw } from 'lucide-react-native';
import { useKioskStore } from '@/store/kioskStore';
import { theme } from '@/theme';

export default function PaymentErrorScreen() {
  const router = useRouter();
  const { clearCart } = useKioskStore();

  const handleRetry = () => {
    router.push('/payment');
  };

  const handleCancel = () => {
    clearCart();
    router.push('/cancelled');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <XCircle size={80} color={theme.colors.error} />
        </View>
        
        <Text style={styles.title}>Pagamento Não Aprovado</Text>
        <Text style={styles.subtitle}>
          Ocorreu um erro ao processar seu pagamento. Por favor, tente novamente ou escolha outra forma de pagamento.
        </Text>

        <View style={styles.errorDetails}>
          <Text style={styles.errorCode}>Código: PAY_001</Text>
          <Text style={styles.errorMessage}>Falha na comunicação com a operadora</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity 
            style={styles.retryButton}
            onPress={handleRetry}
          >
            <RefreshCw size={20} color={theme.colors.white} />
            <Text style={styles.retryButtonText}>Tentar Novamente</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.cancelButton}
            onPress={handleCancel}
          >
            <Text style={styles.cancelButtonText}>Cancelar Pedido</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.helpButton}
          onPress={() => alert('Atendente chamado!')}
        >
          <Text style={styles.helpButtonText}>Chamar Atendente</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  content: {
    maxWidth: 500,
    alignItems: 'center',
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.colors.error + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 32,
  },
  errorDetails: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 20,
    width: '100%',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: theme.colors.error + '30',
  },
  errorCode: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.error,
    marginBottom: 8,
  },
  errorMessage: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  actions: {
    width: '100%',
    gap: 16,
    marginBottom: 24,
  },
  retryButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 32,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  retryButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.white,
  },
  cancelButton: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  helpButton: {
    paddingVertical: 12,
  },
  helpButtonText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textDecorationLine: 'underline',
  },
});
