import { Component, OnInit } from '@angular/core';
import { CartItem, Product, Sale, Payment, PaymentMethod, Customer, Discount } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { MockDataService } from '../../services/mock-data.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  title = 'Market Kasa Sistemi';
  cartItems: CartItem[] = [];
  searchTerm: string = '';
  barcodeInput: string = '';
  searchResults: Product[] = [];
  
  // Payment Operations
  showPaymentModal: boolean = false;
  showSplitPaymentModal: boolean = false;
  saleCompleted: boolean = false;
  
  // Customer Information
  customer: Customer = { name: '', points: 0 };
  showCustomerModal: boolean = false;
  
  // Discount Operations
  showDiscountModal: boolean = false;
  discountValue: number = 0;
  discountType: 'percentage' | 'fixed' = 'percentage';
  
  // Split Payment
  splitPayments: Payment[] = [];
  currentPayment: Payment = { method: 'nakit', amount: 0 };
  remainingAmount: number = 0;
  
  // General Information
  cashierName: string = 'Ahmet Yılmaz';
  currentDateTime: string = '';
  activeCategory: string = 'all';

  constructor(
    public cartService: CartService,
    public mockDataService: MockDataService
  ) {}

  ngOnInit() {
    this.updateDateTime();
    setInterval(() => {
      this.updateDateTime();
    }, 1000);

    this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
      this.remainingAmount = this.cartService.getGrandTotal();
    });
  }

  updateDateTime(): void {
    this.currentDateTime = new Date().toLocaleString('tr-TR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }

  // Product Operations
  onBarcodeScan(): void {
    if (this.barcodeInput) {
      const product = this.mockDataService.getProductByBarcode(this.barcodeInput);
      if (product) {
        this.addProductToCart(product);
      } else {
        alert('Ürün bulunamadı!');
      }
    }
  }

  addProductToCart(product: Product): void {
    if (product.stock > 0) {
      this.cartService.addProduct(product, 1);
      this.barcodeInput = '';
    } else {
      alert('Ürün stokta kalmamıştır!');
    }
  }

  onSearch(): void {
    if (this.searchTerm) {
      this.searchResults = this.mockDataService.searchProducts(this.searchTerm);
    } else {
      this.searchResults = [];
    }
  }

  addToCartFromSearch(product: Product): void {
    this.addProductToCart(product);
    this.searchTerm = '';
    this.searchResults = [];
  }

  removeFromCart(productId: number): void {
    this.cartService.removeProduct(productId);
  }

  updateQuantity(productId: number, quantity: number): void {
    this.cartService.updateQuantity(productId, quantity);
  }

  increaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(item.product.id, item.quantity + 1);
  }

  decreaseQuantity(item: CartItem): void {
    if (item.quantity > 1) {
      this.cartService.updateQuantity(item.product.id, item.quantity - 1);
    } else {
      this.removeFromCart(item.product.id);
    }
  }

  clearCart(): void {
    this.cartService.clearCart();
    this.customer = { name: '', points: 0 };
    this.splitPayments = [];
  }

  // Category Operations
  filterByCategory(category: string): void {
    this.activeCategory = category;
  }

  get filteredProducts(): Product[] {
    const products = this.mockDataService.getProducts();
    if (this.activeCategory === 'all') return products.slice(0, 12);
    return products.filter(p => p.category === this.activeCategory).slice(0, 8);
  }

  get categories(): string[] {
    const categories = this.mockDataService.getProducts().map(p => p.category);
    return ['all', ...new Set(categories)];
  }

  getCategoryIcon(category: string): string {
    const icons: {[key: string]: string} = {
      'all': '📦',
      'Süt Ürünleri': '🥛',
      'Fırın': '🍞',
      'Kahvaltılık': '🍳',
      'Temel Gıda': '🍚',
      'İçecek': '🥤',
      'Atıştırmalık': '🍫',
      'Manav': '🍎',
      'Temizlik': '🧼',
      'Donuk Gıda': '🧊',
      'Bebek Ürünleri': '👶',
      'Ev & Yaşam': '🏠'
    };
    return icons[category] || '📦';
  }

  getProductIcon(product: Product): string {
    const icons: {[key: string]: string} = {
      'Süt Ürünleri': '🥛',
      'Fırın': '🍞',
      'Kahvaltılık': '🍳',
      'Temel Gıda': '🍚',
      'İçecek': '🥤',
      'Atıştırmalık': '🍫',
      'Manav': '🍎',
      'Temizlik': '🧼',
      'Donuk Gıda': '🧊',
      'Bebek Ürünleri': '👶',
      'Ev & Yaşam': '🏠'
    };
    return icons[product.category] || '📦';
  }

  getCategoryName(category: string): string {
    if (category === 'all') return 'Tüm Ürünler';
    return category;
  }

  // Customer Operations
  openCustomerModal(): void {
    this.showCustomerModal = true;
  }

  closeCustomerModal(): void {
    this.showCustomerModal = false;
  }

  saveCustomer(): void {
    if (this.customer.name) {
      this.closeCustomerModal();
    }
  }

  // Discount Operations
  openDiscountModal(): void {
    this.discountValue = 0;
    this.discountType = 'percentage';
    this.showDiscountModal = true;
  }

  closeDiscountModal(): void {
    this.showDiscountModal = false;
  }

  applyDiscount(): void {
    if (this.discountValue > 0) {
      const discount: Discount = {
        type: this.discountType,
        value: this.discountValue
      };
      this.cartService.applyDiscount(discount);
      this.closeDiscountModal();
    }
  }

  removeDiscount(): void {
    this.cartService.clearDiscount();
  }

  // Payment Operations
  openPaymentModal(): void {
    if (this.cartItems.length === 0) {
      alert('Sepetiniz boş!');
      return;
    }
    this.showPaymentModal = true;
  }

  closePaymentModal(): void {
    this.showPaymentModal = false;
  }

  openSplitPaymentModal(): void {
    this.showPaymentModal = false;
    this.showSplitPaymentModal = true;
    this.splitPayments = [];
    this.currentPayment = { method: 'nakit', amount: 0 };
    this.remainingAmount = this.cartService.getGrandTotal();
  }

  closeSplitPaymentModal(): void {
    this.showSplitPaymentModal = false;
    this.splitPayments = [];
  }

  addSplitPayment(): void {
    if (this.currentPayment.amount > 0 && this.currentPayment.amount <= this.remainingAmount) {
      this.splitPayments.push({ ...this.currentPayment });
      this.remainingAmount -= this.currentPayment.amount;
      this.currentPayment = { method: 'nakit', amount: 0 };
      
      if (this.remainingAmount <= 0) {
        this.processSplitPayment();
      }
    }
  }

  removeSplitPayment(index: number): void {
    const removedPayment = this.splitPayments.splice(index, 1)[0];
    this.remainingAmount += removedPayment.amount;
  }

  processSplitPayment(): void {
    const sale: Sale = {
      id: Date.now(),
      items: [...this.cartItems],
      total: this.cartService.getTotal(),
      tax: this.cartService.getTax(),
      discount: this.cartService.getDiscountTotal(),
      grandTotal: this.cartService.getGrandTotal(),
      payments: [...this.splitPayments],
      date: new Date(),
      cashier: this.cashierName,
      customer: this.customer.name ? this.customer : undefined
    };

    this.finalizeSale(sale);
  }

  processSinglePayment(paymentMethod: PaymentMethod): void {
    const sale: Sale = {
      id: Date.now(),
      items: [...this.cartItems],
      total: this.cartService.getTotal(),
      tax: this.cartService.getTax(),
      discount: this.cartService.getDiscountTotal(),
      grandTotal: this.cartService.getGrandTotal(),
      payments: [{ method: paymentMethod, amount: this.cartService.getGrandTotal() }],
      date: new Date(),
      cashier: this.cashierName,
      customer: this.customer.name ? this.customer : undefined
    };

    this.finalizeSale(sale);
  }

  private finalizeSale(sale: Sale): void {
    // Update stocks
    this.cartItems.forEach(item => {
      this.mockDataService.updateProductStock(item.product.id, item.quantity);
    });

    // Save sale
    this.mockDataService.addSale(sale);

    this.saleCompleted = true;
    this.showPaymentModal = false;
    this.showSplitPaymentModal = false;
    
    // Prepare for new sale after 3 seconds
    setTimeout(() => {
      this.cartService.clearCart();
      this.saleCompleted = false;
      this.customer = { name: '', points: 0 };
      this.splitPayments = [];
    }, 3000);
  }

  // Payment Methods
  get paymentMethods(): { value: PaymentMethod; label: string; icon: string }[] {
    return [
      { value: 'nakit', label: 'Nakit', icon: '💰' },
      { value: 'kredi-karti', label: 'Kredi Kartı', icon: '💳' },
      { value: 'dijital-cuzdan', label: 'Dijital Cüzdan', icon: '📱' },
      { value: 'yemek-karti', label: 'Yemek Kartı', icon: '🍽️' },
      { value: 'puan', label: 'Puan', icon: '⭐' },
      { value: 'senet', label: 'Senet', icon: '📄' },
      { value: 'cek', label: 'Çek', icon: '📑' },
      { value: 'havale', label: 'Havale', icon: '🏦' }
    ];
  }

  getPaymentMethodInfo(method: PaymentMethod): { label: string; icon: string } {
    const paymentMethod = this.paymentMethods.find(pm => pm.value === method);
    return paymentMethod || { label: method, icon: '💳' };
  }
}