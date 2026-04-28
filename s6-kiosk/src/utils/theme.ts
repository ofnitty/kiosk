// Theme Configuration for S6 Kiosk

export const colors = {
  // Primary colors
  primary: '#FF6B35', // Orange - main action color
  primaryDark: '#E85A2D',
  primaryLight: '#FF8C5A',
  
  // Success colors
  success: '#2A9D8F', // Teal/Green - confirmation, payment success
  successDark: '#21867A',
  successLight: '#3DB5A5',
  
  // Neutral colors
  white: '#FFFFFF',
  offWhite: '#F8F9FA',
  lightGray: '#E9ECEF',
  mediumGray: '#ADB5BD',
  darkGray: '#6C757D',
  charcoal: '#495057',
  black: '#212529',
  
  // Alert colors
  error: '#DC3545', // Red - errors, alerts
  errorDark: '#C82333',
  warning: '#FFC107', // Yellow/Amber - warnings
  warningDark: '#E0A800',
  
  // Discount color
  discount: '#E63946', // Red for discounts
  
  // Background colors
  background: '#F8F9FA',
  surface: '#FFFFFF',
  surfaceHover: '#F1F3F5',
  
  // Text colors
  textPrimary: '#212529',
  textSecondary: '#6C757D',
  textMuted: '#ADB5BD',
  textInverse: '#FFFFFF',
  
  // Border colors
  border: '#DEE2E6',
  borderLight: '#E9ECEF',
  
  // Shadow colors
  shadow: 'rgba(0, 0, 0, 0.08)',
  shadowMedium: 'rgba(0, 0, 0, 0.12)',
  shadowHeavy: 'rgba(0, 0, 0, 0.16)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  massive: 48,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  round: 9999,
};

export const typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 20,
    xxxl: 24,
    title: 28,
    heading: 32,
    display: 40,
    giant: 56,
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const animation = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 400,
  },
  easing: {
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
};

export const breakpoints = {
  phone: 375,
  tablet: 768,
  desktop: 1024,
  kioskPortrait: 1080,
  kioskLandscape: 1920,
};

export default {
  colors,
  spacing,
  borderRadius,
  typography,
  shadows,
  animation,
  breakpoints,
};
