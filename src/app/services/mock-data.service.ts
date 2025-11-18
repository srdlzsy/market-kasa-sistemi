import { Injectable } from '@angular/core';
import { Product, Sale, Customer, Payment, PaymentMethod } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
private products: Product[] = [
  // Süt Ürünleri
  { id: 1, barcode: '8691234567890', name: 'Süt 1L', price: 25.90, category: 'Süt Ürünleri', stock: 50, taxRate: 8, brand: 'Sütaş', unit: 'adet', minStockLevel: 10, icon: '🥛' },
  { id: 2, barcode: '8691234567891', name: 'Yoğurt 500g', price: 18.50, category: 'Süt Ürünleri', stock: 35, taxRate: 8, brand: 'Pınar', unit: 'adet', minStockLevel: 15, icon: '🥛' },
  { id: 3, barcode: '8691234567892', name: 'Peynir 500g', price: 85.00, category: 'Süt Ürünleri', stock: 20, taxRate: 8, brand: 'Eker', unit: 'adet', minStockLevel: 5, icon: '🧀' },
  { id: 4, barcode: '8691234567893', name: 'Tereyağı 250g', price: 65.00, category: 'Süt Ürünleri', stock: 15, taxRate: 8, brand: 'Sütaş', unit: 'adet', minStockLevel: 8, icon: '🧈' },
  { id: 5, barcode: '8691234567894', name: 'Kaymak 200g', price: 45.00, category: 'Süt Ürünleri', stock: 12, taxRate: 8, brand: 'Pınar', unit: 'adet', minStockLevel: 6, icon: '🥛' },

  // Fırın
  { id: 6, barcode: '8691234567895', name: 'Ekmek', price: 8.50, category: 'Fırın', stock: 100, taxRate: 8, brand: 'Günlük', unit: 'adet', minStockLevel: 20, icon: '🍞' },
  { id: 7, barcode: '8691234567896', name: 'Simit', price: 5.00, category: 'Fırın', stock: 60, taxRate: 8, brand: 'Günlük', unit: 'adet', minStockLevel: 15, icon: '🥯' },
  { id: 8, barcode: '8691234567897', name: 'Poğaça', price: 7.50, category: 'Fırın', stock: 40, taxRate: 8, brand: 'Günlük', unit: 'adet', minStockLevel: 10, icon: '🥐' },
  { id: 9, barcode: '8691234567898', name: 'Krokan', price: 12.00, category: 'Fırın', stock: 25, taxRate: 8, brand: 'Günlük', unit: 'adet', minStockLevel: 8, icon: '🍪' },

  // Kahvaltılık
  { id: 10, barcode: '8691234567899', name: 'Yumurta 30lu', price: 120.00, category: 'Kahvaltılık', stock: 30, taxRate: 8, brand: 'Köy', unit: 'paket', minStockLevel: 10, icon: '🥚' },
  { id: 11, barcode: '8691234567800', name: 'Zeytin 500g', price: 45.00, category: 'Kahvaltılık', stock: 25, taxRate: 1, brand: 'Komili', unit: 'paket', minStockLevel: 8, icon: '🫒' },
  { id: 12, barcode: '8691234567801', name: 'Bal 500g', price: 95.00, category: 'Kahvaltılık', stock: 18, taxRate: 1, brand: 'Balparmak', unit: 'kavanoz', minStockLevel: 5, icon: '🍯' },
  { id: 13, barcode: '8691234567802', name: 'Reçel 400g', price: 32.00, category: 'Kahvaltılık', stock: 22, taxRate: 1, brand: 'Hero', unit: 'kavanoz', minStockLevel: 6, icon: '🍓' },

  // Temel Gıda
  { id: 14, barcode: '8691234567803', name: 'Pirinç 1kg', price: 45.00, category: 'Temel Gıda', stock: 40, taxRate: 1, brand: 'Reis', unit: 'paket', minStockLevel: 15, icon: '🍚' },
  { id: 15, barcode: '8691234567804', name: 'Makarna 500g', price: 18.50, category: 'Temel Gıda', stock: 55, taxRate: 1, brand: 'Filiz', unit: 'paket', minStockLevel: 20, icon: '🍝' },
  { id: 16, barcode: '8691234567805', name: 'Un 1kg', price: 22.00, category: 'Temel Gıda', stock: 35, taxRate: 1, brand: 'Söke', unit: 'paket', minStockLevel: 12, icon: '🌾' },
  { id: 17, barcode: '8691234567806', name: 'Şeker 1kg', price: 28.00, category: 'Temel Gıda', stock: 42, taxRate: 1, brand: 'Torku', unit: 'paket', minStockLevel: 15, icon: '🍬' },
  { id: 18, barcode: '8691234567807', name: 'Tuz 1kg', price: 8.50, category: 'Temel Gıda', stock: 28, taxRate: 1, brand: 'Billur', unit: 'paket', minStockLevel: 10, icon: '🧂' },

  // İçecek
  { id: 19, barcode: '8691234567808', name: 'Kola 1.5L', price: 22.00, category: 'İçecek', stock: 45, taxRate: 18, brand: 'Coca-Cola', unit: 'şişe', minStockLevel: 20, icon: '🥤' },
  { id: 20, barcode: '8691234567809', name: 'Meyve Suyu 1L', price: 18.50, category: 'İçecek', stock: 38, taxRate: 18, brand: 'Cappy', unit: 'kutu', minStockLevel: 15, icon: '🥤' },
  { id: 21, barcode: '8691234567810', name: 'Su 0.5L', price: 3.50, category: 'İçecek', stock: 120, taxRate: 1, brand: 'Erikli', unit: 'şişe', minStockLevel: 50, icon: '💧' },
  { id: 22, barcode: '8691234567811', name: 'Çay 1kg', price: 85.00, category: 'İçecek', stock: 25, taxRate: 1, brand: 'Doğuş', unit: 'paket', minStockLevel: 8, icon: '🫖' },
  { id: 23, barcode: '8691234567812', name: 'Kahve 250g', price: 65.00, category: 'İçecek', stock: 20, taxRate: 18, brand: 'Nescafe', unit: 'kavanoz', minStockLevel: 6, icon: '☕' },

  // Atıştırmalık
  { id: 24, barcode: '8691234567813', name: 'Cips', price: 18.50, category: 'Atıştırmalık', stock: 60, taxRate: 18, brand: 'Lays', unit: 'paket', minStockLevel: 25, icon: '🍟' },
  { id: 25, barcode: '8691234567814', name: 'Çikolata', price: 12.00, category: 'Atıştırmalık', stock: 75, taxRate: 18, brand: 'Albeni', unit: 'adet', minStockLevel: 30, icon: '🍫' },
  { id: 26, barcode: '8691234567815', name: 'Bisküvi', price: 15.50, category: 'Atıştırmalık', stock: 48, taxRate: 18, brand: 'Ülker', unit: 'paket', minStockLevel: 20, icon: '🍪' },
  { id: 27, barcode: '8691234567816', name: 'Kek', price: 8.00, category: 'Atıştırmalık', stock: 35, taxRate: 18, brand: 'Eti', unit: 'adet', minStockLevel: 15, icon: '🧁' },

  // Manav
  { id: 28, barcode: '200000000001', name: 'Domates 1kg', price: 35.00, category: 'Manav', stock: 25, taxRate: 1, brand: '', unit: 'kg', minStockLevel: 10, icon: '🍅' },
  { id: 29, barcode: '200000000002', name: 'Salatalık 1kg', price: 28.00, category: 'Manav', stock: 20, taxRate: 1, brand: '', unit: 'kg', minStockLevel: 8, icon: '🥒' },
  { id: 30, barcode: '200000000003', name: 'Elma 1kg', price: 22.00, category: 'Manav', stock: 30, taxRate: 1, brand: '', unit: 'kg', minStockLevel: 12, icon: '🍎' },
  { id: 31, barcode: '200000000004', name: 'Muz 1kg', price: 45.00, category: 'Manav', stock: 18, taxRate: 1, brand: '', unit: 'kg', minStockLevel: 6, icon: '🍌' },
  { id: 32, barcode: '200000000005', name: 'Portakal 1kg', price: 32.00, category: 'Manav', stock: 22, taxRate: 1, brand: '', unit: 'kg', minStockLevel: 8, icon: '🍊' },

  // Temizlik
  { id: 33, barcode: '8691234567817', name: 'Deterjan', price: 65.00, category: 'Temizlik', stock: 15, taxRate: 18, brand: 'Omo', unit: 'paket', minStockLevel: 5, icon: '🧴' },
  { id: 34, barcode: '8691234567818', name: 'Yumuşatıcı', price: 42.00, category: 'Temizlik', stock: 20, taxRate: 18, brand: 'Lenor', unit: 'şişe', minStockLevel: 8, icon: '🧴' },
  { id: 35, barcode: '8691234567819', name: 'Sabun', price: 8.50, category: 'Temizlik', stock: 65, taxRate: 18, brand: 'Dove', unit: 'adet', minStockLevel: 25, icon: '🧼' },
  { id: 36, barcode: '8691234567820', name: 'Şampuan', price: 45.00, category: 'Temizlik', stock: 25, taxRate: 18, brand: 'Clear', unit: 'şişe', minStockLevel: 10, icon: '🧴' },
  { id: 37, barcode: '8691234567821', name: 'Diş Macunu', price: 32.00, category: 'Temizlik', stock: 30, taxRate: 18, brand: 'Colgate', unit: 'tüp', minStockLevel: 12, icon: '🪥' },

  // Donuk Gıda
  { id: 38, barcode: '8691234567822', name: 'Dondurma 1L', price: 55.00, category: 'Donuk Gıda', stock: 22, taxRate: 8, brand: 'Algida', unit: 'kutu', minStockLevel: 8, icon: '🍦' },
  { id: 39, barcode: '8691234567823', name: 'Pizza', price: 38.00, category: 'Donuk Gıda', stock: 18, taxRate: 8, brand: 'Pınar', unit: 'adet', minStockLevel: 6, icon: '🍕' },
  { id: 40, barcode: '8691234567824', name: 'Kıyma 500g', price: 125.00, category: 'Donuk Gıda', stock: 15, taxRate: 1, brand: 'Banvit', unit: 'paket', minStockLevel: 5, icon: '🥩' },

  // Bebek Ürünleri
  { id: 41, barcode: '8691234567825', name: 'Bebek Bezi', price: 145.00, category: 'Bebek Ürünleri', stock: 12, taxRate: 8, brand: 'Sleepy', unit: 'paket', minStockLevel: 4, icon: '👶' },
  { id: 42, barcode: '8691234567826', name: 'Bebek Maması', price: 85.00, category: 'Bebek Ürünleri', stock: 16, taxRate: 1, brand: 'Semper', unit: 'kutu', minStockLevel: 6, icon: '🍼' },

  // Ev & Yaşam
  { id: 43, barcode: '8691234567827', name: 'Pil AA 4lü', price: 35.00, category: 'Ev & Yaşam', stock: 40, taxRate: 18, brand: 'Duracell', unit: 'paket', minStockLevel: 15, icon: '🔋' },
  { id: 44, barcode: '8691234567828', name: 'Şemsiye', price: 75.00, category: 'Ev & Yaşam', stock: 8, taxRate: 18, brand: 'Totes', unit: 'adet', minStockLevel: 3, icon: '☂️' },
  { id: 45, barcode: '8691234567829', name: 'Pratik Bardak', price: 45.00, category: 'Ev & Yaşam', stock: 25, taxRate: 18, brand: 'Pasabahçe', unit: 'paket', minStockLevel: 10, icon: '🥛' }
];

  private salesHistory: Sale[] = [];
  private customers: Customer[] = [
    { id: 1, name: 'Ahmet Yılmaz', phone: '0555 123 4567', points: 245 },
    { id: 2, name: 'Ayşe Demir', phone: '0555 234 5678', points: 120 },
    { id: 3, name: 'Mehmet Kaya', phone: '0555 345 6789', points: 380 },
    { id: 4, name: 'Fatma Şahin', phone: '0555 456 7890', points: 75 },
    { id: 5, name: 'Mustafa Öztürk', phone: '0555 567 8901', points: 510 }
  ];

  private lastSaleId: number = 1000;

  constructor() {
    this.generateSampleSales();
  }

  // Ürün İşlemleri
  getProducts(): Product[] {
    return this.products;
  }

  getProductByBarcode(barcode: string): Product | undefined {
    return this.products.find(p => p.barcode === barcode);
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  searchProducts(term: string): Product[] {
    return this.products.filter(p => 
      p.name.toLowerCase().includes(term.toLowerCase()) || 
      p.barcode.includes(term) ||
      p.brand?.toLowerCase().includes(term.toLowerCase())
    );
  }

  getProductsByCategory(category: string): Product[] {
    if (category === 'all') return this.products;
    return this.products.filter(p => p.category === category);
  }

  getCategories(): string[] {
    const categories = this.products.map(p => p.category);
    return ['all', ...new Set(categories)];
  }

  getLowStockProducts(): Product[] {
    return this.products.filter(p => p.stock <= p.minStockLevel);
  }

  updateProductStock(productId: number, soldQuantity: number): void {
    const product = this.getProductById(productId);
    if (product) {
      product.stock = Math.max(0, product.stock - soldQuantity);
    }
  }

  // Müşteri İşlemleri
  getCustomers(): Customer[] {
    return this.customers;
  }

  findCustomerByName(name: string): Customer | undefined {
    return this.customers.find(c => c.name.toLowerCase().includes(name.toLowerCase()));
  }

  findCustomerByPhone(phone: string): Customer | undefined {
    return this.customers.find(c => c.phone?.includes(phone));
  }

  addCustomer(customer: Customer): void {
    const newId = Math.max(...this.customers.map(c => c.id || 0)) + 1;
    customer.id = newId;
    this.customers.push(customer);
  }

  updateCustomerPoints(customerId: number, points: number): void {
    const customer = this.customers.find(c => c.id === customerId);
    if (customer) {
      customer.points += points;
    }
  }

  // Satış İşlemleri
  addSale(sale: Sale): void {
    sale.id = ++this.lastSaleId;
    this.salesHistory.unshift(sale);
    
    // Müşteri puanı ekle (her 10 TL için 1 puan)
    if (sale.customer?.id) {
      const pointsEarned = Math.floor(sale.grandTotal / 10);
      this.updateCustomerPoints(sale.customer.id, pointsEarned);
    }
  }

  getSalesHistory(): Sale[] {
    return this.salesHistory;
  }

  getTodaySales(): Sale[] {
    const today = new Date().toDateString();
    return this.salesHistory.filter(sale => 
      new Date(sale.date).toDateString() === today
    );
  }

  getSalesByDateRange(startDate: Date, endDate: Date): Sale[] {
    return this.salesHistory.filter(sale => {
      const saleDate = new Date(sale.date);
      return saleDate >= startDate && saleDate <= endDate;
    });
  }

  getTotalSalesAmount(): number {
    return this.salesHistory.reduce((total, sale) => total + sale.grandTotal, 0);
  }

  getMostSoldProducts(limit: number = 5): { product: Product, quantity: number }[] {
    const productSales = new Map<number, number>();
    
    this.salesHistory.forEach(sale => {
      sale.items.forEach(item => {
        const currentQuantity = productSales.get(item.product.id) || 0;
        productSales.set(item.product.id, currentQuantity + item.quantity);
      });
    });

    return Array.from(productSales.entries())
      .map(([productId, quantity]) => ({
        product: this.getProductById(productId)!,
        quantity
      }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, limit);
  }

  // Raporlama
  getDailyReport(date: Date = new Date()): any {
    const daySales = this.salesHistory.filter(sale => 
      new Date(sale.date).toDateString() === date.toDateString()
    );

    const totalSales = daySales.reduce((sum, sale) => sum + sale.grandTotal, 0);
    const totalItems = daySales.reduce((sum, sale) => sum + sale.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0);
    
    const paymentMethods = daySales.reduce((acc, sale) => {
      sale.payments.forEach(payment => {
        acc[payment.method] = (acc[payment.method] || 0) + payment.amount;
      });
      return acc;
    }, {} as Record<string, number>);

    return {
      date,
      totalSales,
      totalItems,
      transactionCount: daySales.length,
      paymentMethods,
      averageTransaction: totalSales / daySales.length || 0
    };
  }

  // Örnek Satışlar Oluştur
  private generateSampleSales(): void {
    const sampleProducts = this.products.slice(0, 10);
    const sampleCustomers = this.customers.slice(0, 3);
    
    const sampleSales: Sale[] = [
      {
        id: 1001,
        items: [
          { product: sampleProducts[0], quantity: 2, total: sampleProducts[0].price * 2 },
          { product: sampleProducts[1], quantity: 1, total: sampleProducts[1].price * 1 }
        ],
        total: sampleProducts[0].price * 2 + sampleProducts[1].price * 1,
        tax: (sampleProducts[0].price * 2 * sampleProducts[0].taxRate / 100) + 
             (sampleProducts[1].price * 1 * sampleProducts[1].taxRate / 100),
        discount: 0,
        grandTotal: sampleProducts[0].price * 2 + sampleProducts[1].price * 1 + 
                   (sampleProducts[0].price * 2 * sampleProducts[0].taxRate / 100) + 
                   (sampleProducts[1].price * 1 * sampleProducts[1].taxRate / 100),
        payments: [{ method: 'nakit', amount: sampleProducts[0].price * 2 + sampleProducts[1].price * 1 + 
                   (sampleProducts[0].price * 2 * sampleProducts[0].taxRate / 100) + 
                   (sampleProducts[1].price * 1 * sampleProducts[1].taxRate / 100) }],
        date: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 saat önce
        cashier: 'Ahmet Yılmaz',
        customer: sampleCustomers[0]
      },
      {
        id: 1002,
        items: [
          { product: sampleProducts[2], quantity: 1, total: sampleProducts[2].price * 1 },
          { product: sampleProducts[3], quantity: 3, total: sampleProducts[3].price * 3 }
        ],
        total: sampleProducts[2].price * 1 + sampleProducts[3].price * 3,
        tax: (sampleProducts[2].price * 1 * sampleProducts[2].taxRate / 100) + 
             (sampleProducts[3].price * 3 * sampleProducts[3].taxRate / 100),
        discount: 5,
        grandTotal: sampleProducts[2].price * 1 + sampleProducts[3].price * 3 + 
                   (sampleProducts[2].price * 1 * sampleProducts[2].taxRate / 100) + 
                   (sampleProducts[3].price * 3 * sampleProducts[3].taxRate / 100) - 5,
        payments: [
          { method: 'kredi-karti', amount: 50 },
          { method: 'nakit', amount: sampleProducts[2].price * 1 + sampleProducts[3].price * 3 + 
                   (sampleProducts[2].price * 1 * sampleProducts[2].taxRate / 100) + 
                   (sampleProducts[3].price * 3 * sampleProducts[3].taxRate / 100) - 55 }
        ],
        date: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 saat önce
        cashier: 'Ahmet Yılmaz',
        customer: sampleCustomers[1]
      }
    ];

    this.salesHistory.push(...sampleSales);
    this.lastSaleId = 1002;
  }

  // Stok Uyarıları
  getStockAlerts(): { product: Product, message: string }[] {
    const alerts: { product: Product, message: string }[] = [];
    
    this.products.forEach(product => {
      if (product.stock === 0) {
        alerts.push({ 
          product, 
          message: `${product.name} - STOK TÜKENDİ!` 
        });
      } else if (product.stock <= product.minStockLevel) {
        alerts.push({ 
          product, 
          message: `${product.name} - Stok az (${product.stock} adet)` 
        });
      }
    });

    return alerts;
  }

  // Envanter Yönetimi
  updateProduct(productId: number, updates: Partial<Product>): void {
    const product = this.getProductById(productId);
    if (product) {
      Object.assign(product, updates);
    }
  }

  addNewProduct(product: Omit<Product, 'id'>): void {
    const newId = Math.max(...this.products.map(p => p.id)) + 1;
    const newProduct: Product = {
      ...product,
      id: newId
    };
    this.products.push(newProduct);
  }

  // İstatistikler
  getSalesStatistics(): any {
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const weeklySales = this.getSalesByDateRange(weekAgo, today);
    const totalWeeklyRevenue = weeklySales.reduce((sum, sale) => sum + sale.grandTotal, 0);
    const averageDailyRevenue = totalWeeklyRevenue / 7;
    
    const topProducts = this.getMostSoldProducts(3);
    const lowStockCount = this.getLowStockProducts().length;

    return {
      totalWeeklyRevenue,
      averageDailyRevenue,
      transactionCount: weeklySales.length,
      topProducts,
      lowStockCount,
      totalProducts: this.products.length,
      totalCustomers: this.customers.length
    };
  }
}