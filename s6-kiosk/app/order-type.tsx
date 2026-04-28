// Order Type Selection Screen - Dine In or Take Out
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useKioskStore } from '../src/store/kioskStore';
import { t } from '../src/data/mockData';
import { colors, typography, spacing, borderRadius } from '../src/utils/theme';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');
const isLandscape = width > height;

export default function OrderTypeScreen() {
  const router = useRouter();
  const setOrderType = useKioskStore((state) => state.setOrderType);

  const handleSelectDineIn = () => {
    setOrderType('dine-in');
    router.push('/table-select');
  };

  const handleSelectTakeout = () => {
    setOrderType('takeout');
    router.push('/catalog');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Como deseja consumir?</Text>
        <Text style={styles.subtitle}>Escolha uma opção para continuar seu pedido</Text>

        <View style={[styles.optionsContainer, isLandscape && styles.landscapeOptions]}>
          {/* Dine In Option */}
          <TouchableOpacity 
            style={[styles.optionCard, styles.dineInCard]}
            onPress={handleSelectDineIn}
            activeOpacity={0.8}
          >
            <View style={styles.iconContainer}>
              <Ionicons name="restaurant" size={64} color={colors.primary} />
            </View>
            <Text style={styles.optionTitle}>{t('dineIn', 'pt')}</Text>
            <Text style={styles.optionDescription}>
              Selecione sua mesa e receba o pedido no local
            </Text>
            <View style={styles.arrowIndicator}>
              <Ionicons name="arrow-forward" size={24} color={colors.primary} />
            </View>
          </TouchableOpacity>

          {/* Take Out Option */}
          <TouchableOpacity 
            style={[styles.optionCard, styles.takeoutCard]}
            onPress={handleSelectTakeout}
            activeOpacity={0.8}
          >
            <View style={styles.iconContainer}>
              <Ionicons name="bag-handle" size={64} color={colors.success} />
            </View>
            <Text style={styles.optionTitle}>{t('takeout', 'pt')}</Text>
            <Text style={styles.optionDescription}>
              Faça seu pedido e retire no balcão
            </Text>
            <View style={styles.arrowIndicator}>
              <Ionicons name="arrow-forward" size={24} color={colors.success} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Help Button */}
      <TouchableOpacity style={styles.helpButton}>
        <Ionicons name="help-circle-outline" size={24} color={colors.textSecondary} />
        <Text style={styles.helpText}>{t('help', 'pt')}</Text>
      </TouchableOpacity>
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
  },
  backButton: {
    padding: spacing.sm,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xxxl,
    justifyContent: 'center',
  },
  title: {
    fontSize: typography.fontSize.heading,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: typography.fontSize.lg,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.huge * 2,
  },
  optionsContainer: {
    gap: spacing.xxl,
  },
  landscapeOptions: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  optionCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xxl,
    padding: spacing.huge,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  dineInCard: {
    borderColor: colors.primary + '40',
  },
  takeoutCard: {
    borderColor: colors.success + '40',
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.offWhite,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  optionTitle: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  optionDescription: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  arrowIndicator: {
    marginTop: spacing.xl,
    padding: spacing.md,
    backgroundColor: colors.offWhite,
    borderRadius: borderRadius.round,
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
    gap: spacing.md,
  },
  helpText: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    fontWeight: typography.fontWeight.medium,
  },
});
