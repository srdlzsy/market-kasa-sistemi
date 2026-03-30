export interface Product {
  id: number;
  barcode: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  taxRate: number;
  brand?: string;
  unit?: string;
  minStockLevel: number;
  image?: string;
  icon?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  total: number;
  discount?: number;
}

export type PaymentMethod =
  | 'nakit'
  | 'kredi-karti'
  | 'dijital-cuzdan'
  | 'yemek-karti'
  | 'puan'
  | 'senet'
  | 'cek'
  | 'havale';

export interface Payment {
  method: PaymentMethod;
  amount: number;
  reference?: string;
}

export interface Customer {
  id?: number;
  name: string;
  phone?: string;
  points: number;
  email?: string;
  address?: string;
}

export interface Discount {
  type: 'percentage' | 'fixed';
  value: number;
  reason?: string;
}

export interface Sale {
  id: number;
  items: CartItem[];
  total: number;
  tax: number;
  discount: number;
  grandTotal: number;
  payments: Payment[];
  date: Date;
  cashier: string;
  customer?: Customer;
}

export interface CartSummary {
  total: number;
  tax: number;
  discount: number;
  grandTotal: number;
  itemCount: number;
}

export interface StockAlert {
  product: Product;
  message: string;
  severity: 'critical' | 'warning';
}

export interface PaymentMethodOption {
  value: PaymentMethod;
  label: string;
  icon: string;
  description: string;
}
