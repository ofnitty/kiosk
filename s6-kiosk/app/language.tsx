// Language Selection Screen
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
import { LANGUAGES, MORE_LANGUAGES, t } from '../src/data/mockData';
import { useKioskStore } from '../src/store/kioskStore';
import { colors, typography, spacing, borderRadius } from '../src/utils/theme';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');
const isLandscape = width > height;

export default function LanguageScreen() {
  const router = useRouter();
  const setCurrentLanguage = useKioskStore((state) => state.setCurrentLanguage);
  const [showMoreLanguages, setShowMoreLanguages] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSelectLanguage = (code: string) => {
    setCurrentLanguage(code);
    router.push('/order-type');
  };

  const filteredLanguages = MORE_LANGUAGES.filter(
    (lang) =>
      lang.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lang.nativeName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>{t('selectLanguage', 'pt')}</Text>
      </View>

      {/* Main Languages Grid */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.languagesGrid}>
          {LANGUAGES.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              style={styles.languageCard}
              onPress={() => handleSelectLanguage(lang.code)}
            >
              <Text style={styles.flag}>{lang.flag}</Text>
              <Text style={styles.languageName}>{lang.name}</Text>
              <Text style={styles.nativeName}>{lang.nativeName}</Text>
            </TouchableOpacity>
          ))}

          {/* More Languages Button */}
          <TouchableOpacity
            style={[styles.languageCard, styles.moreLanguagesCard]}
            onPress={() => setShowMoreLanguages(true)}
          >
            <Ionicons name="globe-outline" size={32} color={colors.primary} />
            <Text style={[styles.languageName, styles.moreLanguagesText]}>
              {t('moreLanguages', 'pt')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* More Languages Modal */}
      <Modal
        visible={showMoreLanguages}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowMoreLanguages(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t('moreLanguages', 'pt')}</Text>
              <TouchableOpacity onPress={() => setShowMoreLanguages(false)}>
                <Ionicons name="close" size={28} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>

            {/* Search Input */}
            <View style={styles.searchContainer}>
              <Ionicons name="search" size={20} color={colors.textMuted} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder={t('searchLanguage', 'pt')}
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor={colors.textMuted}
              />
            </View>

            {/* Languages List */}
            <ScrollView style={styles.languagesList}>
              {filteredLanguages.map((lang) => (
                <TouchableOpacity
                  key={lang.code}
                  style={styles.languageItem}
                  onPress={() => {
                    handleSelectLanguage(lang.code);
                    setShowMoreLanguages(false);
                  }}
                >
                  <Text style={styles.itemFlag}>{lang.flag}</Text>
                  <View style={styles.itemTextContainer}>
                    <Text style={styles.itemName}>{lang.name}</Text>
                    <Text style={styles.itemNativeName}>{lang.nativeName}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Close Button */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowMoreLanguages(false)}
            >
              <Text style={styles.closeButtonText}>{t('back', 'pt')}</Text>
            </TouchableOpacity>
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
  languagesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xxl,
    justifyContent: 'center',
  },
  languageCard: {
    width: isLandscape ? 180 : 200,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.xxl,
    alignItems: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  flag: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  languageName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  nativeName: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  moreLanguagesCard: {
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: colors.offWhite,
  },
  moreLanguagesText: {
    color: colors.primary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: borderRadius.xxl,
    borderTopRightRadius: borderRadius.xxl,
    maxHeight: height * 0.8,
    paddingBottom: spacing.xxl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalTitle: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.offWhite,
    marginHorizontal: spacing.xxl,
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.lg,
    height: 56,
  },
  searchIcon: {
    marginRight: spacing.md,
  },
  searchInput: {
    flex: 1,
    fontSize: typography.fontSize.lg,
    color: colors.textPrimary,
  },
  languagesList: {
    maxHeight: 400,
    paddingHorizontal: spacing.xxl,
  },
  languageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  itemFlag: {
    fontSize: 32,
    marginRight: spacing.lg,
  },
  itemTextContainer: {
    flex: 1,
  },
  itemName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.medium,
    color: colors.textPrimary,
  },
  itemNativeName: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  closeButton: {
    backgroundColor: colors.lightGray,
    marginHorizontal: spacing.xxl,
    marginTop: spacing.xl,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
});
