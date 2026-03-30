import { Injectable, computed, signal } from '@angular/core';
import { CartItem, CartSummary, Discount, Product } from '../models/pos.models';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly discountState = signal<Discount | null>(null);
  private readonly cartItemsState = signal<CartItem[]>([]);

  readonly cartItems = this.cartItemsState.asReadonly();
  readonly discount = this.discountState.asReadonly();
  readonly summary = computed<CartSummary>(() => {
    const items = this.cartItemsState();
    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const discount = items.reduce((sum, item) => sum + (item.discount ?? 0), 0);
    const tax = items.reduce((sum, item) => {
      const taxableAmount = item.product.price * item.quantity - (item.discount ?? 0);
      return sum + (taxableAmount * item.product.taxRate) / 100;
    }, 0);

    return {
      total,
      tax,
      discount,
      grandTotal: Math.max(0, total - discount + tax),
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0)
    };
  });

  addProduct(product: Product, quantity: number = 1): void {
    this.cartItemsState.update((items) => {
      const existing = items.find((item) => item.product.id === product.id);

      if (existing) {
        return this.recalculateItems(
          items.map((item) =>
            item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
          ),
          this.discountState()
        );
      }

      return this.recalculateItems([...items, { product, quantity, total: product.price * quantity }], this.discountState());
    });
  }

  removeProduct(productId: number): void {
    this.cartItemsState.update((items) =>
      this.recalculateItems(
        items.filter((item) => item.product.id !== productId),
        this.discountState()
      )
    );
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeProduct(productId);
      return;
    }

    this.cartItemsState.update((items) =>
      this.recalculateItems(
        items.map((item) => (item.product.id === productId ? { ...item, quantity } : item)),
        this.discountState()
      )
    );
  }

  applyDiscount(discount: Discount): void {
    this.discountState.set(discount);
    this.cartItemsState.update((items) => this.recalculateItems(items, discount));
  }

  clearDiscount(): void {
    this.discountState.set(null);
    this.cartItemsState.update((items) => this.recalculateItems(items, null));
  }

  clearCart(): void {
    this.discountState.set(null);
    this.cartItemsState.set([]);
  }

  private recalculateItems(items: CartItem[], discount: Discount | null): CartItem[] {
    return items.map((item) => {
      const baseTotal = item.product.price * item.quantity;
      let discountAmount = 0;

      if (discount) {
        if (discount.type === 'percentage') {
          discountAmount = (baseTotal * discount.value) / 100;
        } else if (items.length > 0) {
          discountAmount = discount.value / items.length;
        }
      }

      return {
        ...item,
        discount: discountAmount || undefined,
        total: Math.max(0, baseTotal - discountAmount)
      };
    });
  }
}
