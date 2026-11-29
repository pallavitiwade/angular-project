import { Component, OnInit } from '@angular/core';
import { Product } from '../Model/product';
import { WishlistServiceService } from '../wishlist-service.service';
import { CartServiceService } from '../cart-service.service';
import { ProductServiceService } from '../product-service.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
products: Product[] = [];
  categories: any[] = [];

  searchTerm = '';
  selectedCategory = 'All';
  mobileMenuOpen = false;

  cartCount = 0;
  wishlistCount = 0;

  newsletterEmail = '';
  newsletterMessage = '';

  constructor(
    private productService: ProductServiceService,
    private cartService:CartServiceService,
    private wishlistService: WishlistServiceService
  ) {}

  ngOnInit(): void {

    this.products = this.productService.getProducts();

    this.categories = [
      {
        name: "Women's Fashion",
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400',
        filter: 'Fashion'
      },
      {
        name: "Men's Fashion",
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400',
        filter: 'Fashion'
      },
      {
        name: 'Footwear',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
        filter: 'Footwear'
      },
      {
        name: 'Bags & Luggage',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        filter: 'Bags & Luggage'
      },
      {
        name: 'Accessories',
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400',
        filter: 'Accessories'
      },
      {
        name: 'Home & Living',
        image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400',
        filter: 'Home & Living'
      },
      {
        name: 'Deals & Offers',
        image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=400',
        filter: 'All'
      }
    ];

    this.cartService.cartItems$.subscribe(() => {
      this.cartCount = this.cartService.getCartCount();
    });

    this.wishlistService.wishlistItems$.subscribe(items => {
      this.wishlistCount = items.length;
    });

  }

  get filteredProducts(): Product[] {

    return this.products.filter(product => {

      const matchesSearch =
        product.name.toLowerCase().includes(
          this.searchTerm.toLowerCase()
        );

      const matchesCategory =
        this.selectedCategory === 'All' ||
        product.category === this.selectedCategory;

      return matchesSearch && matchesCategory;

    });

  }

  selectCategory(category: string): void {
    this.selectedCategory = category;

    document.getElementById('products')
      ?.scrollIntoView({ behavior: 'smooth' });
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }

  toggleWishlist(product: Product): void {
    this.wishlistService.toggleWishlist(product);
  }

  isWishlisted(productId: number): boolean {
    return this.wishlistService.isWishlisted(productId);
  }

  subscribeNewsletter(): void {

    if (!this.newsletterEmail.trim()) {
      this.newsletterMessage = 'Please enter your email address.';
      return;
    }

    const validEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        this.newsletterEmail
      );

    if (!validEmail) {
      this.newsletterMessage = 'Please enter a valid email.';
      return;
    }

    this.newsletterMessage =
      'Thank you! Newsletter subscription received.';

    this.newsletterEmail = '';

  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = 'All';
  }



}




