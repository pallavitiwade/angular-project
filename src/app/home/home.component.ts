import { Component, OnDestroy, OnInit } from '@angular/core';
import { Product } from '../Model/product';
import { WishlistServiceService } from '../wishlist-service.service';
import { CartServiceService } from '../cart-service.service';
import { ProductServiceService } from '../product-service.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit,OnDestroy  {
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
    this.startSlider();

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


  currentSlide = 0;
  slideInterval: any;

  categoriess = [
    { name: 'For You', icon: 'bi-stars' },
    { name: 'Fashion', icon: 'bi-handbag' },
    { name: 'Mobiles', icon: 'bi-phone' },
    { name: 'Electronics', icon: 'bi-laptop' },
    { name: 'Beauty', icon: 'bi-magic' },
    { name: 'Home', icon: 'bi-house-door' },
    { name: 'Appliances', icon: 'bi-tv' },
    { name: 'Toys', icon: 'bi-controller' },
    { name: 'Food', icon: 'bi-cup-hot' },
    { name: 'Automotive', icon: 'bi-car-front' },
    { name: 'Sports', icon: 'bi-dribbble' },
    { name: 'Furniture', icon: 'bi-lamp' },
    { name: 'Books', icon: 'bi-book' },
    { name: 'Grocery', icon: 'bi-basket' }
  ];

  banners = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1400',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1400',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400',
    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=1400',
    'https://plus.unsplash.com/premium_photo-1674255466849-b23fc5f5d3eb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_photo-1740020241546-1fedd053207b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_photo-1740020266751-138ca2429cca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_photo-1740020266177-d4cae0fd36b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
  ];

  offers = [
    {
      name: 'Beauty Products',
      discount: 'Up to 40% Off',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500'
    },
    {
      name: 'Makeup Collection',
      discount: 'Up to 35% Off',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500'
    },
    {
      name: 'Skincare',
      discount: 'Up to 30% Off',
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500'
    }
  ];

  // ngOnInit(): void {
  //   this.startSlider();
  // }

  startSlider(): void {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 3000);
  }

  nextSlide(): void {
    this.currentSlide =
      (this.currentSlide + 1) % this.banners.length;
  }

  previousSlide(): void {
    this.currentSlide =
      (this.currentSlide - 1 + this.banners.length)
      % this.banners.length;
  }

  ngOnDestroy(): void {
    clearInterval(this.slideInterval);
  }

}








