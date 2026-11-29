import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from './Model/cart';
import { Product } from './Model/product';

@Injectable({
  providedIn: 'root'
})
export class CartServiceService {

private readonly storageKey = 'shopifyretail_cart';

  private cartSubject = new BehaviorSubject<CartItem[]>(
    this.loadCart()
  );

  cartItems$ = this.cartSubject.asObservable();

  private loadCart(): CartItem[] {
    try {
      return JSON.parse(
        localStorage.getItem(this.storageKey) || '[]'
      );
    } catch {
      return [];
    }
  }

  private updateCart(items: CartItem[]): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(items)
    );

    this.cartSubject.next(items);
  }

  addToCart(product: Product): void {
    const items = [...this.cartSubject.value];

    const existing = items.find(
      item => item.product.id === product.id
    );

    if (existing) {
      if (existing.quantity < product.stock) {
        existing.quantity++;
      }
    } else if (product.stock > 0) {
      items.push({
        product,
        quantity: 1
      });
    }

    this.updateCart(items);
  }

  increaseQuantity(productId: number): void {
    const items = [...this.cartSubject.value];

    const item = items.find(
      x => x.product.id === productId
    );

    if (item && item.quantity < item.product.stock) {
      item.quantity++;
      this.updateCart(items);
    }
  }

  decreaseQuantity(productId: number): void {
    const items = [...this.cartSubject.value];

    const item = items.find(
      x => x.product.id === productId
    );

    if (item) {
      item.quantity--;

      if (item.quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        this.updateCart(items);
      }
    }
  }

  removeFromCart(productId: number): void {
    const items = this.cartSubject.value.filter(
      x => x.product.id !== productId
    );

    this.updateCart(items);
  }

  clearCart(): void {
    this.updateCart([]);
  }

  getCartCount(): number {
    return this.cartSubject.value.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }

  getCartTotal(): number {
    return this.cartSubject.value.reduce(
      (total, item) =>
        total + item.product.price * item.quantity,
      0
    );
  }



}
