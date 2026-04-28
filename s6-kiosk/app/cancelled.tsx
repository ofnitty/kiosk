import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { XOctagon, ShoppingCart } from 'lucide-react-native';
import { useKioskStore } from '@/store/kioskStore';
import { theme } from '@/theme';

export default function CancelledScreen() {
  const router = useRouter();
  const { clearCart } = useKioskStore();

  const handleNewOrder = () => {
    clearCart();
    router.push('/');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <XOctagon size={80} color={theme.colors.error} />
        </View>
        
        <Text style={styles.title}>Pedido Cancelado</Text>
        <Text style={styles.subtitle}>
          Seu pedido foi cancelado com sucesso. Você pode iniciar um novo pedido a qualquer momento.
        </Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Se você já realizou algum pagamento, entre em contato com o caixa para solicitar o reembolso.
          </Text>
        </View>

        <TouchableOpacity 
          style={styles.newOrderButton}
          onPress={handleNewOrder}
        >
          <ShoppingCart size={20} color={theme.colors.white} />
          <Text style={styles.newOrderButtonText}>Novo Pedido</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.helpButton}
          onPress={() => alert('Atendente chamado!')}
        >
          <Text style={styles.helpButtonText}>Precisa de Ajuda?</Text>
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
    backgroundColor: `${theme.colors.error}15`,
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
  infoBox: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 20,
    width: '100%',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  infoText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  newOrderButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 48,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
    width: '100%',
  },
  newOrderButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.white,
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
