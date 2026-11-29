import { Injectable } from '@angular/core';
import {Product} from './Model/product'

@Injectable({
  providedIn: 'root'
})
export class ProductServiceService {

private products: Product[] = [
    {
      id: 1,
      name: 'Urban Backpack',
      description: 'Premium everyday backpack',
      price: 49.99,
      oldPrice: 69.99,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
      category: 'Bags & Luggage',
      rating: 4.8,
      reviews: 128,
      badge: 'Sale',
      stock: 25
    },
    {
      id: 2,
      name: 'Essential Hoodie',
      description: 'Comfortable premium cotton hoodie',
      price: 39.99,
      oldPrice: 49.99,
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600',
      category: 'Fashion',
      rating: 4.7,
      reviews: 96,
      badge: 'Best Seller',
      stock: 30
    },
    {
      id: 3,
      name: 'Premium Sneakers',
      description: 'Modern casual everyday sneakers',
      price: 59.99,
      oldPrice: 79.99,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
      category: 'Footwear',
      rating: 4.9,
      reviews: 142,
      badge: 'New',
      stock: 18
    },
    {
      id: 4,
      name: 'Polarized Sunglasses',
      description: 'Premium UV protection sunglasses',
      price: 24.99,
      oldPrice: 34.99,
      image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600',
      category: 'Accessories',
      rating: 4.6,
      reviews: 87,
      stock: 40
    },
    {
      id: 5,
      name: 'Minimal Watch',
      description: 'Elegant modern wristwatch',
      price: 69.99,
      oldPrice: 89.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
      category: 'Accessories',
      rating: 4.8,
      reviews: 110,
      stock: 15
    },
    {
      id: 6,
      name: 'Scented Candle',
      description: 'Relaxing premium scented candle',
      price: 19.99,
      oldPrice: 25.99,
      image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600',
      category: 'Home & Living',
      rating: 4.7,
      reviews: 76,
      stock: 50
    }
  ];

  getProducts(): Product[] {

    return [...this.products];
}

 getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

}
