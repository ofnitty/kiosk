// Table Selection Screen for Dine-In
import React from 'react';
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
import { TABLES, t } from '../src/data/mockData';
import { colors, typography, spacing, borderRadius } from '../src/utils/theme';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');
const isLandscape = width > height;

export default function TableSelectScreen() {
  const router = useRouter();
  const setSelectedTable = useKioskStore((state) => state.setSelectedTable);
  const selectedTable = useKioskStore((state) => state.selectedTable);

  const handleSelectTable = (table: typeof TABLES[0]) => {
    if (table.available) {
      setSelectedTable(table);
      router.push('/catalog');
    }
  };

  const handleUnknownTable = () => {
    setSelectedTable(null);
    router.push('/catalog');
  };

  // Group tables by section
  const sections = Array.from(new Set(TABLES.map(t => t.section)));

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>{t('selectTable', 'pt')}</Text>
      </View>

      {/* Table Grid */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {sections.map((section) => (
          <View key={section} style={styles.section}>
            <Text style={styles.sectionTitle}>{section}</Text>
            <View style={styles.tablesGrid}>
              {TABLES.filter(t => t.section === section).map((table) => (
                <TouchableOpacity
                  key={table.id}
                  style={[
                    styles.tableCard,
                    !table.available && styles.tableUnavailable,
                    selectedTable?.id === table.id && styles.tableSelected,
                  ]}
                  onPress={() => handleSelectTable(table)}
                  disabled={!table.available}
                >
                  <Text style={[styles.tableNumber, !table.available && styles.tableTextDisabled]}>
                    {table.number}
                  </Text>
                  <Text style={[styles.tableSeats, !table.available && styles.tableTextDisabled]}>
                    {table.seats} {table.seats === 1 ? 'pessoa' : 'pessoas'}
                  </Text>
                  {!table.available && (
                    <View style={styles.unavailableBadge}>
                      <Text style={styles.unavailableText}>Ocupada</Text>
                    </View>
                  )}
                  {selectedTable?.id === table.id && (
                    <View style={styles.selectedBadge}>
                      <Ionicons name="checkmark" size={16} color={colors.white} />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Unknown Table Option */}
        <TouchableOpacity style={styles.unknownTableButton} onPress={handleUnknownTable}>
          <Ionicons name="help-circle" size={24} color={colors.primary} />
          <Text style={styles.unknownTableText}>{t('unknownTable', 'pt')}</Text>
        </TouchableOpacity>
      </ScrollView>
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
    fontSize: typography.fontSize.heading,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.xxxl,
  },
  section: {
    marginBottom: spacing.xxl,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  tablesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
  },
  tableCard: {
    width: isLandscape ? 100 : 110,
    aspectRatio: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
  },
  tableUnavailable: {
    backgroundColor: colors.lightGray,
    opacity: 0.7,
  },
  tableSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '10',
  },
  tableNumber: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  tableSeats: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  tableTextDisabled: {
    color: colors.textMuted,
  },
  unavailableBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: colors.error,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  unavailableText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    color: colors.white,
  },
  selectedBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unknownTableButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    paddingVertical: spacing.xl,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  unknownTableText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary,
  },
});
