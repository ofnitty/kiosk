// Types for S6 Kiosk System

export type Language = {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
};

export type Category = {
  id: string;
  name: Record<string, string>;
  icon: string;
  order: number;
};

export type Modifier = {
  id: string;
  name: Record<string, string>;
  price: number;
  included?: boolean;
};

export type ModifierGroup = {
  id: string;
  name: Record<string, string>;
  type: 'single' | 'multiple';
  required: boolean;
  min?: number;
  max?: number;
  modifiers: Modifier[];
};

export type Product = {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  price: number;
  oldPrice?: number;
  image: string;
  categoryId: string;
  isFeatured?: boolean;
  isPromotion?: boolean;
  discountPercent?: number;
  modifierGroups?: ModifierGroup[];
  available: boolean;
};

export type CartItem = {
  id: string;
  product: Product;
  quantity: number;
  selectedModifiers: Record<string, Modifier[]>;
  totalPrice: number;
};

export type Table = {
  id: string;
  number: string;
  seats: number;
  available: boolean;
  section: string;
};

export type Coupon = {
  code: string;
  description: Record<string, string>;
  discountType: 'percent' | 'fixed';
  discountValue: number;
  minAmount?: number;
  valid: boolean;
};

export type OrderType = 'dine-in' | 'takeout';

export type PaymentMethod = 'cashier' | 'card' | 'pix' | 'wallet';

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'completed'
  | 'cancelled'
  | 'payment_pending';

export type Order = {
  id: string;
  number: string;
  items: CartItem[];
  orderType: OrderType;
  tableId?: string;
  pickupNumber?: string;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  couponCode?: string;
  paymentMethod?: PaymentMethod;
  status: OrderStatus;
  createdAt: Date;
};

export type Banner = {
  id: string;
  image: string;
  title: Record<string, string>;
  subtitle: Record<string, string>;
  cta: Record<string, string>;
  backgroundColor: string;
};

export type AppState = {
  currentLanguage: string;
  orderType: OrderType | null;
  selectedTable: Table | null;
  cart: CartItem[];
  coupon: Coupon | null;
  currentOrder: Order | null;
  isInactivityMode: boolean;
  idleTimeSeconds: number;
};
