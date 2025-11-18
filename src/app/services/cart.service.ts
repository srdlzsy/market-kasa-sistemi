import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Product, Discount, PaymentMethod } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  private discount: Discount | null = null;
  
  cart$ = this.cartSubject.asObservable();

  addProduct(product: Product, quantity: number = 1): void {
    const existingItem = this.cartItems.find(item => item.product.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
      this.updateItemTotal(existingItem);
    } else {
      const newItem: CartItem = {
        product,
        quantity,
        total: product.price * quantity
      };
      this.cartItems.push(newItem);
    }
    
    this.cartSubject.next([...this.cartItems]);
  }

  removeProduct(productId: number): void {
    this.cartItems = this.cartItems.filter(item => item.product.id !== productId);
    this.cartSubject.next([...this.cartItems]);
  }

  updateQuantity(productId: number, quantity: number): void {
    const item = this.cartItems.find(item => item.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeProduct(productId);
      } else {
        item.quantity = quantity;
        this.updateItemTotal(item);
        this.cartSubject.next([...this.cartItems]);
      }
    }
  }

  applyDiscount(discount: Discount): void {
    this.discount = discount;
    this.cartItems.forEach(item => this.updateItemTotal(item));
    this.cartSubject.next([...this.cartItems]);
  }

  clearDiscount(): void {
    this.discount = null;
    this.cartItems.forEach(item => {
      item.discount = undefined;
      this.updateItemTotal(item);
    });
    this.cartSubject.next([...this.cartItems]);
  }

  private updateItemTotal(item: CartItem): void {
    let total = item.quantity * item.product.price;
    
    if (this.discount) {
      if (this.discount.type === 'percentage') {
        item.discount = total * (this.discount.value / 100);
        total -= item.discount;
      } else if (this.discount.type === 'fixed') {
        item.discount = this.discount.value / this.cartItems.length;
        total -= item.discount;
      }
    }
    
    item.total = Math.max(0, total);
  }

  clearCart(): void {
    this.cartItems = [];
    this.discount = null;
    this.cartSubject.next([]);
  }

  getTotal(): number {
    return this.cartItems.reduce((total, item) => total + (item.quantity * item.product.price), 0);
  }

  getTax(): number {
    return this.cartItems.reduce((tax, item) => {
      const itemTotal = item.discount ? (item.quantity * item.product.price) - item.discount : item.quantity * item.product.price;
      return tax + (itemTotal * item.product.taxRate / 100);
    }, 0);
  }

  getDiscountTotal(): number {
    return this.cartItems.reduce((total, item) => total + (item.discount || 0), 0);
  }

  getGrandTotal(): number {
    return this.getTotal() - this.getDiscountTotal() + this.getTax();
  }

  getItemCount(): number {
    return this.cartItems.reduce((count, item) => count + item.quantity, 0);
  }

  getCartSummary() {
    return {
      total: this.getTotal(),
      tax: this.getTax(),
      discount: this.getDiscountTotal(),
      grandTotal: this.getGrandTotal(),
      itemCount: this.getItemCount()
    };
  }
}