// Idle/Attraction Screen - Mode propaganda
import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { BANNERS } from '../src/data/mockData';
import { colors, typography, spacing } from '../src/utils/theme';

const { width, height } = Dimensions.get('window');
const isLandscape = width > height;

export default function Index() {
  const router = useRouter();
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Auto-rotate banners
  useEffect(() => {
    const interval = setInterval(() => {
      // Fade out
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start(() => {
        // Change banner
        setCurrentBannerIndex((prev) => (prev + 1) % BANNERS.length);
        
        // Reset animation values
        fadeAnim.setValue(0);
        scaleAnim.setValue(1);
        
        // Fade in
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 7000,
            useNativeDriver: true,
          }),
        ]).start();
      });
    }, 8000); // 8 seconds per banner

    return () => clearInterval(interval);
  }, []);

  const handleTouch = () => {
    router.push('/language');
  };

  const currentBanner = BANNERS[currentBannerIndex];

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={handleTouch}
      activeOpacity={1}
    >
      <Animated.View style={[styles.bannerContainer, { transform: [{ scale: scaleAnim }] }]}>
        <ImageBackground
          source={{ uri: currentBanner.image }}
          style={styles.backgroundImage}
          imageStyle={styles.imageStyle}
        >
          <View style={[styles.overlay, { backgroundColor: currentBanner.backgroundColor + 'CC' }]}>
            <View style={styles.content}>
              <Text style={styles.title}>{currentBanner.title.pt}</Text>
              <Text style={styles.subtitle}>{currentBanner.subtitle.pt}</Text>
              <View style={styles.ctaButton}>
                <Text style={styles.ctaText}>{currentBanner.cta.pt}</Text>
              </View>
            </View>
          </View>
        </ImageBackground>
      </Animated.View>

      {/* Bottom bar with logo and touch prompt */}
      <View style={styles.bottomBar}>
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>S6</Text>
          </View>
          <Text style={styles.brandName}>POS KIOSK</Text>
        </View>
        
        <View style={styles.touchPrompt}>
          <View style={styles.touchCircle}>
            <View style={styles.touchDot} />
          </View>
          <Text style={styles.touchText}>Toque para começar</Text>
        </View>

        <View style={styles.languageIndicator}>
          <Text style={styles.languageText}>🇧🇷 PT</Text>
        </View>
      </View>

      {/* Pagination dots */}
      <View style={styles.pagination}>
        {BANNERS.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentBannerIndex && styles.activeDot,
            ]}
          />
        ))}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  bannerContainer: {
    flex: 1,
    overflow: 'hidden',
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  imageStyle: {
    resizeMode: 'cover',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xxxl,
  },
  content: {
    alignItems: 'center',
    maxWidth: 800,
  },
  title: {
    fontSize: isLandscape ? typography.fontSize.heading : typography.fontSize.display,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
    textAlign: 'center',
    marginBottom: spacing.lg,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: isLandscape ? typography.fontSize.xxl : typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.medium,
    color: colors.white,
    textAlign: 'center',
    marginBottom: spacing.xxxl,
    opacity: 0.95,
  },
  ctaButton: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.huge * 1.5,
    paddingVertical: spacing.huge,
    borderRadius: borderRadius.xxl,
    marginTop: spacing.xxl,
  },
  ctaText: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xxxl,
    paddingVertical: spacing.xxl,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 50,
    height: 50,
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  logoText: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.white,
  },
  brandName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.white,
    letterSpacing: 2,
  },
  touchPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  touchCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  touchDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.white,
  },
  touchText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.medium,
    color: colors.white,
    opacity: 0.9,
  },
  languageIndicator: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: borderRadius.round,
  },
  languageText: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    color: colors.white,
  },
  pagination: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  activeDot: {
    backgroundColor: colors.white,
    width: 30,
    borderRadius: 5,
  },
});

// Fix for undefined borderRadius
const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  round: 9999,
};
