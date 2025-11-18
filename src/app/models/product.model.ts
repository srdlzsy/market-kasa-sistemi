export interface Product {
  id: number;
  barcode: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  taxRate: number;
  image?: string;
  brand?: string;
  unit?: string;
  minStockLevel: number;
  icon?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  total: number;
  discount?: number;
}

export interface Payment {
  method: PaymentMethod;
  amount: number;
  reference?: string;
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

export interface Customer {
  id?: number;
  name: string;
  phone?: string;
  points: number;
  email?: string;
  address?: string;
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

export interface Discount {
  type: 'percentage' | 'fixed';
  value: number;
  reason?: string;
}