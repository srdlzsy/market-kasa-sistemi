import { PaymentMethodOption } from '../models/pos.models';

export const CATEGORY_META: Record<string, { label: string; icon: string }> = {
  all: { label: 'Tüm Ürünler', icon: 'bi-grid-1x2-fill' },
  'Süt Ürünleri': { label: 'Süt Ürünleri', icon: 'bi-cup-straw' },
  Firin: { label: 'Fırın', icon: 'bi-basket2-fill' },
  Kahvaltilik: { label: 'Kahvaltılık', icon: 'bi-egg-fried' },
  'Temel Gida': { label: 'Temel Gıda', icon: 'bi-box2-heart-fill' },
  Icecek: { label: 'İçecek', icon: 'bi-cup-hot-fill' },
  Atistirmalik: { label: 'Atıştırmalık', icon: 'bi-cookie' },
  Manav: { label: 'Manav', icon: 'bi-apple' },
  Temizlik: { label: 'Temizlik', icon: 'bi-droplet-half' },
  'Donuk Gida': { label: 'Donuk Gıda', icon: 'bi-snow2' },
  'Bebek Urunleri': { label: 'Bebek Ürünleri', icon: 'bi-balloon-heart-fill' },
  'Ev ve Yasam': { label: 'Ev ve Yaşam', icon: 'bi-house-heart-fill' }
};

export const PAYMENT_METHODS: PaymentMethodOption[] = [
  { value: 'nakit', label: 'Nakit', icon: 'bi-cash-stack', description: 'Hızlı tahsilat' },
  { value: 'kredi-karti', label: 'Kredi Kartı', icon: 'bi-credit-card-2-front-fill', description: 'Kart ile ödeme' },
  { value: 'dijital-cuzdan', label: 'Dijital Cüzdan', icon: 'bi-phone-fill', description: 'Mobil cüzdan ve QR' },
  { value: 'yemek-karti', label: 'Yemek Kartı', icon: 'bi-wallet2', description: 'Kurumsal yemek kartı' },
  { value: 'puan', label: 'Puan', icon: 'bi-stars', description: 'Sadakat puanı kullanımı' },
  { value: 'senet', label: 'Senet', icon: 'bi-file-earmark-text-fill', description: 'Vadeli tahsilat' },
  { value: 'cek', label: 'Çek', icon: 'bi-receipt-cutoff', description: 'Çek ile ödeme' },
  { value: 'havale', label: 'Havale', icon: 'bi-bank', description: 'Banka transferi' }
];
