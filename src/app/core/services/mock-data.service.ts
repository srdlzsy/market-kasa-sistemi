import { Injectable, signal } from '@angular/core';
import { Customer, Product, Sale, StockAlert } from '../models/pos.models';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private readonly productsState = signal<Product[]>(
    this.withProductImages([
      { id: 1, barcode: '8691234567890', name: 'Süt 1L', price: 25.9, category: 'Süt Ürünleri', stock: 50, taxRate: 8, brand: 'Sütaş', unit: 'adet', minStockLevel: 10, icon: 'bi-cup-straw' },
      { id: 2, barcode: '8691234567891', name: 'Yoğurt 500g', price: 18.5, category: 'Süt Ürünleri', stock: 35, taxRate: 8, brand: 'Pınar', unit: 'adet', minStockLevel: 15, icon: 'bi-cup' },
      { id: 3, barcode: '8691234567892', name: 'Peynir 500g', price: 85, category: 'Süt Ürünleri', stock: 20, taxRate: 8, brand: 'Eker', unit: 'adet', minStockLevel: 5, icon: 'bi-triangle-fill' },
      { id: 4, barcode: '8691234567893', name: 'Tereyağı 250g', price: 65, category: 'Süt Ürünleri', stock: 15, taxRate: 8, brand: 'Sütaş', unit: 'adet', minStockLevel: 8, icon: 'bi-circle-square' },
      { id: 5, barcode: '8691234567895', name: 'Ekmek', price: 8.5, category: 'Firin', stock: 100, taxRate: 8, brand: 'Günlük', unit: 'adet', minStockLevel: 20, icon: 'bi-basket2-fill' },
      { id: 6, barcode: '8691234567896', name: 'Simit', price: 5, category: 'Firin', stock: 60, taxRate: 8, brand: 'Günlük', unit: 'adet', minStockLevel: 15, icon: 'bi-record-circle-fill' },
      { id: 7, barcode: '8691234567899', name: 'Yumurta 30lu', price: 120, category: 'Kahvaltilik', stock: 30, taxRate: 8, brand: 'Köy', unit: 'paket', minStockLevel: 10, icon: 'bi-egg-fried' },
      { id: 8, barcode: '8691234567800', name: 'Zeytin 500g', price: 45, category: 'Kahvaltilik', stock: 25, taxRate: 1, brand: 'Komili', unit: 'paket', minStockLevel: 8, icon: 'bi-circle-fill' },
      { id: 9, barcode: '8691234567803', name: 'Pirinç 1kg', price: 45, category: 'Temel Gida', stock: 40, taxRate: 1, brand: 'Reis', unit: 'paket', minStockLevel: 15, icon: 'bi-box-seam-fill' },
      { id: 10, barcode: '8691234567804', name: 'Makarna 500g', price: 18.5, category: 'Temel Gida', stock: 55, taxRate: 1, brand: 'Filiz', unit: 'paket', minStockLevel: 20, icon: 'bi-bezier2' },
      { id: 11, barcode: '8691234567808', name: 'Kola 1.5L', price: 22, category: 'Icecek', stock: 45, taxRate: 18, brand: 'Coca-Cola', unit: 'şişe', minStockLevel: 20, icon: 'bi-cup-straw' },
      { id: 12, barcode: '8691234567810', name: 'Su 0.5L', price: 3.5, category: 'Icecek', stock: 120, taxRate: 1, brand: 'Erikli', unit: 'şişe', minStockLevel: 50, icon: 'bi-droplet-fill' },
      { id: 13, barcode: '8691234567812', name: 'Kahve 250g', price: 65, category: 'Icecek', stock: 20, taxRate: 18, brand: 'Nescafe', unit: 'kavanoz', minStockLevel: 6, icon: 'bi-cup-hot-fill' },
      { id: 14, barcode: '8691234567813', name: 'Cips', price: 18.5, category: 'Atistirmalik', stock: 60, taxRate: 18, brand: 'Lays', unit: 'paket', minStockLevel: 25, icon: 'bi-hexagon-fill' },
      { id: 15, barcode: '8691234567814', name: 'Çikolata', price: 12, category: 'Atistirmalik', stock: 75, taxRate: 18, brand: 'Albeni', unit: 'adet', minStockLevel: 30, icon: 'bi-square-fill' },
      { id: 16, barcode: '200000000001', name: 'Domates 1kg', price: 35, category: 'Manav', stock: 25, taxRate: 1, brand: 'Taze', unit: 'kg', minStockLevel: 10, icon: 'bi-circle-fill' },
      { id: 17, barcode: '200000000003', name: 'Elma 1kg', price: 22, category: 'Manav', stock: 30, taxRate: 1, brand: 'Taze', unit: 'kg', minStockLevel: 12, icon: 'bi-apple' },
      { id: 18, barcode: '8691234567817', name: 'Deterjan', price: 65, category: 'Temizlik', stock: 15, taxRate: 18, brand: 'Omo', unit: 'paket', minStockLevel: 5, icon: 'bi-droplet-half' },
      { id: 19, barcode: '8691234567819', name: 'Sabun', price: 8.5, category: 'Temizlik', stock: 65, taxRate: 18, brand: 'Dove', unit: 'adet', minStockLevel: 25, icon: 'bi-water' },
      { id: 20, barcode: '8691234567822', name: 'Dondurma 1L', price: 55, category: 'Donuk Gida', stock: 22, taxRate: 8, brand: 'Algida', unit: 'kutu', minStockLevel: 8, icon: 'bi-snow2' },
      { id: 21, barcode: '8691234567823', name: 'Pizza', price: 38, category: 'Donuk Gida', stock: 18, taxRate: 8, brand: 'Pınar', unit: 'adet', minStockLevel: 6, icon: 'bi-disc-fill' },
      { id: 22, barcode: '8691234567825', name: 'Bebek Bezi', price: 145, category: 'Bebek Urunleri', stock: 12, taxRate: 8, brand: 'Sleepy', unit: 'paket', minStockLevel: 4, icon: 'bi-balloon-heart-fill' },
      { id: 23, barcode: '8691234567826', name: 'Bebek Maması', price: 85, category: 'Bebek Urunleri', stock: 16, taxRate: 1, brand: 'Semper', unit: 'kutu', minStockLevel: 6, icon: 'bi-heart-pulse-fill' },
      { id: 24, barcode: '8691234567827', name: 'Pil AA 4lü', price: 35, category: 'Ev ve Yasam', stock: 40, taxRate: 18, brand: 'Duracell', unit: 'paket', minStockLevel: 15, icon: 'bi-lightning-charge-fill' },
      { id: 25, barcode: '8691234567828', name: 'Şemsiye', price: 75, category: 'Ev ve Yasam', stock: 8, taxRate: 18, brand: 'Totes', unit: 'adet', minStockLevel: 3, icon: 'bi-umbrella-fill' }
    ])
  );

  private readonly customersState = signal<Customer[]>([
    { id: 1, name: 'Ahmet Yılmaz', phone: '0555 123 45 67', points: 245, email: 'ahmet@example.com' },
    { id: 2, name: 'Ayşe Demir', phone: '0555 234 56 78', points: 120, email: 'ayse@example.com' },
    { id: 3, name: 'Mehmet Kaya', phone: '0555 345 67 89', points: 380, email: 'mehmet@example.com' },
    { id: 4, name: 'Fatma Şahin', phone: '0555 456 78 90', points: 75, email: 'fatma@example.com' }
  ]);

  private readonly salesHistoryState = signal<Sale[]>([
    {
      id: 1001,
      items: [],
      total: 127.3,
      tax: 8.98,
      discount: 0,
      grandTotal: 136.28,
      payments: [{ method: 'nakit', amount: 136.28 }],
      date: new Date(Date.now() - 90 * 60 * 1000),
      cashier: 'Ahmet Yılmaz',
      customer: { id: 1, name: 'Ahmet Yılmaz', phone: '0555 123 45 67', points: 245 }
    },
    {
      id: 1002,
      items: [],
      total: 214,
      tax: 19.08,
      discount: 10,
      grandTotal: 223.08,
      payments: [
        { method: 'kredi-karti', amount: 150 },
        { method: 'nakit', amount: 73.08 }
      ],
      date: new Date(Date.now() - 35 * 60 * 1000),
      cashier: 'Ahmet Yılmaz',
      customer: { id: 2, name: 'Ayşe Demir', phone: '0555 234 56 78', points: 120 }
    }
  ]);

  private lastSaleId = 1002;

  getProducts(): Product[] {
    return this.productsState();
  }

  getCategories(): string[] {
    return ['all', ...new Set(this.productsState().map((product) => product.category))];
  }

  searchProducts(term: string): Product[] {
    const normalized = term.trim().toLocaleLowerCase('tr');
    return this.productsState().filter((product) =>
      [product.name, product.barcode, product.brand ?? ''].some((value) =>
        value.toLocaleLowerCase('tr').includes(normalized)
      )
    );
  }

  getProductByBarcode(barcode: string): Product | undefined {
    return this.productsState().find((product) => product.barcode === barcode.trim());
  }

  getLowStockProducts(): Product[] {
    return this.productsState().filter((product) => product.stock <= product.minStockLevel);
  }

  getStockAlerts(): StockAlert[] {
    return this.getLowStockProducts().map((product) => ({
      product,
      message:
        product.stock === 0
          ? `${product.name} için stok tükendi`
          : `${product.name} kritik seviyeye indi (${product.stock} ${product.unit ?? 'adet'})`,
      severity: product.stock === 0 ? 'critical' : 'warning'
    }));
  }

  getSalesHistory(): Sale[] {
    return this.salesHistoryState();
  }

  addSale(sale: Sale): void {
    const nextSale = { ...sale, id: ++this.lastSaleId };
    this.salesHistoryState.update((sales) => [nextSale, ...sales]);

    if (nextSale.customer?.id) {
      const earnedPoints = Math.floor(nextSale.grandTotal / 10);
      this.updateCustomerPoints(nextSale.customer.id, earnedPoints);
    }
  }

  updateProductStock(productId: number, soldQuantity: number): void {
    this.productsState.update((products) =>
      products.map((product) =>
        product.id === productId ? { ...product, stock: Math.max(0, product.stock - soldQuantity) } : product
      )
    );
  }

  findCustomerByName(name: string): Customer | undefined {
    const normalized = name.trim().toLocaleLowerCase('tr');
    return this.customersState().find((customer) => customer.name.toLocaleLowerCase('tr').includes(normalized));
  }

  findCustomerByPhone(phone: string): Customer | undefined {
    return this.customersState().find((customer) => customer.phone?.includes(phone.trim()));
  }

  addCustomer(customer: Customer): Customer {
    const newCustomer = {
      ...customer,
      id: Math.max(...this.customersState().map((item) => item.id ?? 0), 0) + 1
    };

    this.customersState.update((customers) => [...customers, newCustomer]);
    return newCustomer;
  }

  updateCustomerPoints(customerId: number, points: number): void {
    this.customersState.update((customers) =>
      customers.map((customer) =>
        customer.id === customerId ? { ...customer, points: customer.points + points } : customer
      )
    );
  }

  getDailyReport(date: Date = new Date()): { totalSales: number; transactionCount: number; averageTransaction: number } {
    const daySales = this.salesHistoryState().filter(
      (sale) => new Date(sale.date).toDateString() === date.toDateString()
    );
    const totalSales = daySales.reduce((sum, sale) => sum + sale.grandTotal, 0);

    return {
      totalSales,
      transactionCount: daySales.length,
      averageTransaction: daySales.length ? totalSales / daySales.length : 0
    };
  }

  getMostSoldProducts(limit: number = 4): { product: Product; quantity: number }[] {
    const productMap = new Map<number, number>();

    this.salesHistoryState().forEach((sale) => {
      sale.items.forEach((item) => {
        productMap.set(item.product.id, (productMap.get(item.product.id) ?? 0) + item.quantity);
      });
    });

    return Array.from(productMap.entries())
      .map(([productId, quantity]) => ({
        product: this.productsState().find((item) => item.id === productId) ?? this.productsState()[0],
        quantity
      }))
      .filter((item) => item.product)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, limit);
  }

  getSalesStatistics(): {
    totalWeeklyRevenue: number;
    transactionCount: number;
    lowStockCount: number;
    totalProducts: number;
  } {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const weeklySales = this.salesHistoryState().filter((sale) => new Date(sale.date) >= sevenDaysAgo);

    return {
      totalWeeklyRevenue: weeklySales.reduce((sum, sale) => sum + sale.grandTotal, 0),
      transactionCount: weeklySales.length,
      lowStockCount: this.getLowStockProducts().length,
      totalProducts: this.productsState().length
    };
  }

  private withProductImages(products: Product[]): Product[] {
    const imageMap: Record<string, string> = {
      'Süt Ürünleri': 'https://loremflickr.com/640/480/dairy?lock=11',
      Firin: 'https://loremflickr.com/640/480/bakery?lock=12',
      Kahvaltilik: 'https://loremflickr.com/640/480/breakfast?lock=13',
      'Temel Gida': 'https://loremflickr.com/640/480/grocery?lock=14',
      Icecek: 'https://loremflickr.com/640/480/drink?lock=15',
      Atistirmalik: 'https://loremflickr.com/640/480/snack?lock=16',
      Manav: 'https://loremflickr.com/640/480/fruit?lock=17',
      Temizlik: 'https://loremflickr.com/640/480/cleaning?lock=18',
      'Donuk Gida': 'https://loremflickr.com/640/480/frozen-food?lock=19',
      'Bebek Urunleri': 'https://loremflickr.com/640/480/baby-products?lock=20',
      'Ev ve Yasam': 'https://loremflickr.com/640/480/home?lock=21'
    };

    return products.map((product) => ({
      ...product,
      image: `${imageMap[product.category] ?? 'https://loremflickr.com/640/480/grocery?lock=22'}&product=${product.id}`
    }));
  }
}
