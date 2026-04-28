// Utility functions for S6 Kiosk

import { Product, Modifier } from '../types';

export const formatCurrency = (value: number, locale: string = 'pt-BR', currency: string = 'BRL'): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(value);
};

export const formatNumber = (value: number, locale: string = 'pt-BR'): string => {
  return new Intl.NumberFormat(locale).format(value);
};

export const calculateProductTotal = (product: Product, selectedModifiers: Record<string, Modifier[]>): number => {
  let total = product.price;
  
  Object.values(selectedModifiers).flat().forEach(modifier => {
    if (!modifier.included) {
      total += modifier.price;
    }
  });
  
  return total;
};

export const generateOrderNumber = (): string => {
  return `#${Math.floor(Math.random() * 9000) + 1000}`;
};

export const generatePickupNumber = (): string => {
  return `${Math.floor(Math.random() * 900) + 100}`;
};

export const sleep = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => {
      func(...args);
    }, wait);
  };
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
};

export const getDiscountLabel = (product: Product, lang: string): string | null => {
  if (product.discountPercent) {
    return `-${product.discountPercent}%`;
  }
  if (product.oldPrice && product.price < product.oldPrice) {
    const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
    return `-${discount}%`;
  }
  return null;
};

export const isProductCustomizable = (product: Product): boolean => {
  return !!product.modifierGroups && product.modifierGroups.length > 0;
};

export const validateModifierSelection = (
  groups: any[],
  selectedModifiers: Record<string, Modifier[]>
): { valid: boolean; message?: string } => {
  for (const group of groups) {
    const selected = selectedModifiers[group.id] || [];
    
    if (group.required && selected.length === 0) {
      return { valid: false, message: `Please select at least one option from ${group.name.en}` };
    }
    
    if (group.min && selected.length < group.min) {
      return { valid: false, message: `Minimum ${group.min} selections required` };
    }
    
    if (group.max && selected.length > group.max) {
      return { valid: false, message: `Maximum ${group.max} selections allowed` };
    }
  }
  
  return { valid: true };
};

export const getGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};
