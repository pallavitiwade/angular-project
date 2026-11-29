import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from './Model/product';

@Injectable({
  providedIn: 'root'
})
export class WishlistServiceService {


private readonly storageKey = 'shopifyretail_wishlist';

  private wishlistSubject = new BehaviorSubject<Product[]>(
    this.loadWishlist()
  );

  wishlistItems$ = this.wishlistSubject.asObservable();

  private loadWishlist(): Product[] {
    try {
      return JSON.parse(
        localStorage.getItem(this.storageKey) || '[]'
      );
    } catch {
      return [];
    }
  }

  toggleWishlist(product: Product): void {
    let items = [...this.wishlistSubject.value];

    const exists = items.some(
      item => item.id === product.id
    );

    if (exists) {
      items = items.filter(
        item => item.id !== product.id
      );
    } else {
      items.push(product);
    }

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(items)
    );

    this.wishlistSubject.next(items);
  }

  isWishlisted(id: number): boolean {
    return this.wishlistSubject.value.some(
      item => item.id === id
    );
  }



}
