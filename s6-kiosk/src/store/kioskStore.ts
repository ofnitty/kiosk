// Zustand Store for S6 Kiosk

import { create } from 'zustand';
import { CartItem, Coupon, Order, OrderType, Table, Product, Modifier } from '../types';

interface KioskState {
  // Language & Navigation
  currentLanguage: string;
  setCurrentLanguage: (lang: string) => void;

  // Order Type & Table
  orderType: OrderType | null;
  setOrderType: (type: OrderType) => void;
  selectedTable: Table | null;
  setSelectedTable: (table: Table | null) => void;

  // Cart Management
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, selectedModifiers: Record<string, Modifier[]>) => void;
  removeFromCart: (itemId: string) => void;
  updateCartItemQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;

  // Coupon
  coupon: Coupon | null;
  setCoupon: (coupon: Coupon | null) => void;

  // Current Order
  currentOrder: Order | null;
  setCurrentOrder: (order: Order | null) => void;

  // Inactivity Mode
  isInactivityMode: boolean;
  setIsInactivityMode: (mode: boolean) => void;
  idleTimeSeconds: number;
  setIdleTimeSeconds: (seconds: number) => void;
  resetIdleTimer: () => void;

  // Processing state for idle timeout
  isProcessing: boolean;
  setIsProcessing: (processing: boolean) => void;
  resetToIdle: () => void;

  // Calculations
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
}

const TAX_RATE = 0.1; // 10% tax

export const useKioskStore = create<KioskState>((set, get) => ({
  // Language & Navigation
  currentLanguage: 'pt',
  setCurrentLanguage: (lang) => set({ currentLanguage: lang }),

  // Order Type & Table
  orderType: null,
  setOrderType: (type) => set({ orderType: type, isProcessing: true }),
  selectedTable: null,
  setSelectedTable: (table) => set({ selectedTable: table }),

  // Cart Management
  cart: [],
  addToCart: (product, quantity, selectedModifiers) => {
    const state = get();
    let modifierTotal = 0;
    Object.values(selectedModifiers).flat().forEach(mod => {
      if (!mod.included) {
        modifierTotal += mod.price;
      }
    });

    const itemTotal = (product.price + modifierTotal) * quantity;

    const newItem: CartItem = {
      id: `${product.id}-${Date.now()}`,
      product,
      quantity,
      selectedModifiers,
      totalPrice: itemTotal,
    };

    set({ cart: [...state.cart, newItem], isProcessing: false });
  },
  removeFromCart: (itemId) => {
    const state = get();
    set({ cart: state.cart.filter(item => item.id !== itemId) });
  },
  updateCartItemQuantity: (itemId, quantity) => {
    const state = get();
    if (quantity <= 0) {
      set({ cart: state.cart.filter(item => item.id !== itemId) });
    } else {
      set({
        cart: state.cart.map(item =>
          item.id === itemId ? { ...item, quantity, totalPrice: (item.totalPrice / item.quantity) * quantity } : item
        ),
      });
    }
  },
  clearCart: () => set({ cart: [], coupon: null, selectedTable: null, orderType: null, isProcessing: false }),

  // Coupon
  coupon: null,
  setCoupon: (coupon) => set({ coupon }),

  // Current Order
  currentOrder: null,
  setCurrentOrder: (order) => set({ currentOrder: order, isProcessing: !!order }),

  // Inactivity Mode
  isInactivityMode: false,
  setIsInactivityMode: (mode) => set({ isInactivityMode: mode }),
  idleTimeSeconds: 0,
  setIdleTimeSeconds: (seconds) => set({ idleTimeSeconds: seconds }),
  resetIdleTimer: () => set({ idleTimeSeconds: 0 }),

  // Processing state
  isProcessing: false,
  setIsProcessing: (processing) => set({ isProcessing: processing }),
  
  // Reset to idle mode (attract screen)
  resetToIdle: () => set({
    cart: [],
    coupon: null,
    selectedTable: null,
    orderType: null,
    currentOrder: null,
    currentLanguage: 'pt',
    isInactivityMode: true,
    idleTimeSeconds: 0,
    isProcessing: false,
  }),

  // Calculations - these are computed on the fly
  subtotal: 0,
  discount: 0,
  tax: 0,
  total: 0,
}));

// Helper function to calculate totals
export const calculateTotals = (cart: CartItem[], coupon: Coupon | null): { subtotal: number; discount: number; tax: number; total: number } => {
  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);

  let discount = 0;
  if (coupon && coupon.valid) {
    if (coupon.discountType === 'percent') {
      discount = subtotal * (coupon.discountValue / 100);
    } else {
      discount = coupon.discountValue;
    }
    if (coupon.minAmount && subtotal < coupon.minAmount) {
      discount = 0;
    }
  }

  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = taxableAmount * TAX_RATE;
  const total = taxableAmount + tax;

  return {
    subtotal,
    discount,
    tax,
    total,
  };
};
