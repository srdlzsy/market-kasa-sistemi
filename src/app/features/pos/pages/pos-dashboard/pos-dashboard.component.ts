import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CATEGORY_META, PAYMENT_METHODS } from '../../../../core/config/pos-presets';
import {
  CartItem,
  Customer,
  Discount,
  Payment,
  PaymentMethod,
  PaymentMethodOption,
  Product,
  Sale,
  StockAlert
} from '../../../../core/models/pos.models';
import { CartService } from '../../../../core/services/cart.service';
import { MockDataService } from '../../../../core/services/mock-data.service';
import { StatCardComponent } from '../../../../shared/ui/stat-card/stat-card.component';

@Component({
  selector: 'app-pos-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe, DatePipe, StatCardComponent],
  templateUrl: './pos-dashboard.component.html',
  styleUrl: './pos-dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PosDashboardComponent implements OnDestroy {
  private readonly cartService = inject(CartService);
  private readonly mockDataService = inject(MockDataService);

  readonly title = 'NovaPOS Market Kasa';
  readonly cashierName = 'Ahmet Yilmaz';
  readonly paymentMethods = PAYMENT_METHODS;

  readonly currentTime = signal(new Date());
  readonly barcodeInput = signal('');
  readonly searchTerm = signal('');
  readonly activeCategory = signal('all');

  readonly showPaymentModal = signal(false);
  readonly showSplitPaymentModal = signal(false);
  readonly showCustomerModal = signal(false);
  readonly showDiscountModal = signal(false);
  readonly saleCompleted = signal(false);

  readonly customer = signal<Customer>({ name: '', points: 0 });
  readonly discountValue = signal(0);
  readonly discountType = signal<'percentage' | 'fixed'>('percentage');
  readonly splitPayments = signal<Payment[]>([]);
  readonly currentPaymentMethod = signal<PaymentMethod>('nakit');
  readonly currentPaymentAmount = signal(0);
  readonly toastMessage = signal('');

  readonly cartItems = this.cartService.cartItems;
  readonly summary = this.cartService.summary;

  readonly categories = computed(() => this.mockDataService.getCategories());
  readonly searchResults = computed(() => {
    const term = this.searchTerm().trim();
    return term ? this.mockDataService.searchProducts(term).slice(0, 6) : [];
  });
  readonly filteredProducts = computed(() => {
    const category = this.activeCategory();
    const products = this.mockDataService.getProducts();
    return (category === 'all' ? products : products.filter((product) => product.category === category)).slice(0, 16);
  });
  readonly stockAlerts = computed(() => this.mockDataService.getStockAlerts().slice(0, 4));
  readonly topProducts = computed(() => this.mockDataService.getMostSoldProducts(4));
  readonly recentSales = computed(() => this.mockDataService.getSalesHistory().slice(0, 5));
  readonly remainingAmount = computed(() =>
    Math.max(0, this.summary().grandTotal - this.splitPayments().reduce((sum, payment) => sum + payment.amount, 0))
  );
  readonly discountPreview = computed(() => {
    const currentTotal = this.summary().grandTotal;
    const value = this.discountValue();
    if (value <= 0) {
      return currentTotal;
    }

    return this.discountType() === 'percentage'
      ? currentTotal * (1 - value / 100)
      : Math.max(0, currentTotal - value);
  });
  readonly dashboardStats = computed(() => {
    const daily = this.mockDataService.getDailyReport();
    const weekly = this.mockDataService.getSalesStatistics();

    return [
      {
        label: 'Bugunku Ciro',
        value: `${daily.totalSales.toFixed(2)} TL`,
        hint: `${daily.transactionCount} islem`,
        icon: 'bi-graph-up-arrow',
        tone: 'sky' as const
      },
      {
        label: 'Ortalama Sepet',
        value: `${daily.averageTransaction.toFixed(2)} TL`,
        hint: 'Anlik satis ritmi',
        icon: 'bi-receipt',
        tone: 'mint' as const
      },
      {
        label: 'Kritik Stok',
        value: `${weekly.lowStockCount} urun`,
        hint: 'Siparis onerisi hazir',
        icon: 'bi-exclamation-triangle-fill',
        tone: 'amber' as const
      },
      {
        label: '7 Gunluk Hacim',
        value: `${weekly.totalWeeklyRevenue.toFixed(2)} TL`,
        hint: `${weekly.totalProducts} aktif urun`,
        icon: 'bi-bar-chart-fill',
        tone: 'rose' as const
      }
    ];
  });

  private readonly clockInterval = setInterval(() => this.currentTime.set(new Date()), 1000);

  ngOnDestroy(): void {
    clearInterval(this.clockInterval);
  }

  getCategoryLabel(category: string): string {
    return CATEGORY_META[category]?.label ?? category;
  }

  getCategoryIcon(category: string): string {
    return CATEGORY_META[category]?.icon ?? 'bi-grid-1x2-fill';
  }

  getPaymentMethodInfo(method: PaymentMethod): PaymentMethodOption {
    return this.paymentMethods.find((item) => item.value === method) ?? this.paymentMethods[0];
  }

  trackByProductId = (_: number, product: Product): number => product.id;
  trackByCartItem = (_: number, item: CartItem): number => item.product.id;
  trackBySaleId = (_: number, sale: Sale): number => sale.id;
  trackByPaymentIndex = (index: number): number => index;
  trackByAlertProduct = (_: number, alert: StockAlert): number => alert.product.id;
  trackByTopProduct = (_: number, item: { product: Product; quantity: number }): number => item.product.id;

  updateBarcodeInput(value: string): void {
    this.barcodeInput.set(value);
  }

  updateSearchTerm(value: string): void {
    this.searchTerm.set(value);
  }

  updateCustomerField<K extends keyof Customer>(field: K, value: Customer[K]): void {
    this.customer.update((customer) => ({ ...customer, [field]: value }));
  }

  setDiscountValue(value: number): void {
    this.discountValue.set(Number(value) || 0);
  }

  setCurrentPaymentMethod(value: PaymentMethod): void {
    this.currentPaymentMethod.set(value);
  }

  setCurrentPaymentAmount(value: number): void {
    this.currentPaymentAmount.set(Number(value) || 0);
  }

  onBarcodeScan(): void {
    const product = this.mockDataService.getProductByBarcode(this.barcodeInput());
    if (!product) {
      this.showToast('Barkoda ait urun bulunamadi.');
      return;
    }

    this.addProductToCart(product);
  }

  addProductToCart(product: Product): void {
    if (product.stock <= 0) {
      this.showToast('Urun stokta gorunmuyor.');
      return;
    }

    this.cartService.addProduct(product);
    this.barcodeInput.set('');
    this.searchTerm.set('');
  }

  removeFromCart(productId: number): void {
    this.cartService.removeProduct(productId);
  }

  increaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(item.product.id, item.quantity + 1);
  }

  decreaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(item.product.id, item.quantity - 1);
  }

  clearCart(): void {
    this.cartService.clearCart();
    this.customer.set({ name: '', points: 0 });
    this.splitPayments.set([]);
  }

  openCustomerModal(): void {
    this.showCustomerModal.set(true);
  }

  saveCustomer(): void {
    const draft = this.customer();
    if (!draft.name.trim()) {
      return;
    }

    const existingCustomer =
      (draft.phone && this.mockDataService.findCustomerByPhone(draft.phone)) ||
      this.mockDataService.findCustomerByName(draft.name);

    if (existingCustomer) {
      this.customer.set({ ...existingCustomer, ...draft });
    } else {
      this.customer.set(this.mockDataService.addCustomer({ ...draft }));
    }

    this.showCustomerModal.set(false);
  }

  openDiscountModal(): void {
    this.discountValue.set(0);
    this.discountType.set('percentage');
    this.showDiscountModal.set(true);
  }

  applyDiscount(): void {
    const value = this.discountValue();
    if (value <= 0) {
      return;
    }

    const discount: Discount = {
      type: this.discountType(),
      value,
      reason: 'Kasiyer indirimi'
    };

    this.cartService.applyDiscount(discount);
    this.showDiscountModal.set(false);
  }

  removeDiscount(): void {
    this.cartService.clearDiscount();
  }

  openPaymentModal(): void {
    if (!this.cartItems().length) {
      this.showToast('Odeme baslatmak icin sepete urun ekleyin.');
      return;
    }

    this.showPaymentModal.set(true);
  }

  openSplitPaymentModal(): void {
    if (!this.cartItems().length) {
      this.showToast('Parcali odeme icin once urun ekleyin.');
      return;
    }

    this.showPaymentModal.set(false);
    this.showSplitPaymentModal.set(true);
    this.splitPayments.set([]);
    this.currentPaymentMethod.set('nakit');
    this.currentPaymentAmount.set(0);
  }

  addSplitPayment(): void {
    const amount = this.currentPaymentAmount();
    if (amount <= 0 || amount > this.remainingAmount()) {
      return;
    }

    this.splitPayments.update((payments) => [...payments, { method: this.currentPaymentMethod(), amount }]);
    this.currentPaymentAmount.set(0);
  }

  removeSplitPayment(index: number): void {
    this.splitPayments.update((payments) => payments.filter((_, itemIndex) => itemIndex !== index));
  }

  processSinglePayment(method: PaymentMethod): void {
    this.finalizeSale([{ method, amount: this.summary().grandTotal }]);
  }

  processSplitPayment(): void {
    if (this.remainingAmount() > 0) {
      return;
    }

    this.finalizeSale(this.splitPayments());
  }

  closeAllModals(): void {
    this.showCustomerModal.set(false);
    this.showDiscountModal.set(false);
    this.showPaymentModal.set(false);
    this.showSplitPaymentModal.set(false);
  }

  private finalizeSale(payments: Payment[]): void {
    const sale: Sale = {
      id: Date.now(),
      items: this.cartItems(),
      total: this.summary().total,
      tax: this.summary().tax,
      discount: this.summary().discount,
      grandTotal: this.summary().grandTotal,
      payments,
      date: new Date(),
      cashier: this.cashierName,
      customer: this.customer().name ? this.customer() : undefined
    };

    this.cartItems().forEach((item) => this.mockDataService.updateProductStock(item.product.id, item.quantity));
    this.mockDataService.addSale(sale);

    this.closeAllModals();
    this.saleCompleted.set(true);

    setTimeout(() => {
      this.clearCart();
      this.saleCompleted.set(false);
    }, 2500);
  }

  private showToast(message: string): void {
    this.toastMessage.set(message);
    setTimeout(() => this.toastMessage.set(''), 2200);
  }

  private scheduleViewportScaleUpdate(): void {}
}
