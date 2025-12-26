import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { BlogService } from '../../core/services/blog.service';
import { CategoryService } from '../../core/services/category.service';
import { Product } from '../../core/models/product.model';
import { Blog } from '../../core/models/blog.model';
import { Category } from '../../core/models/category.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  saleProducts: Product[] = [];
  allProducts: Product[] = [];
  recentBlogs: Blog[] = [];
  categories: Category[] = [];
  
  activeTab: 'all' | 'sales' | 'featured' = 'all';
  currentSlide = 0;
  
  heroSlides = [
    {
      title: 'We Bring Spring Come to Life',
      subtitle: 'WELCOME TO PONSAI',
      description: 'Ponsai will bring a beautiful spring with a variety of flowers to your lovely home.',
      image: 'assets/images/hero/slide-1.jpg',
      buttonText: 'Shop All Bonsai'
    },
    {
      title: 'Nature in Miniature',
      subtitle: 'DISCOVER THE ART',
      description: 'Explore our collection of beautiful bonsai trees, carefully cultivated for your home.',
      image: 'assets/images/hero/slide-2.jpg',
      buttonText: 'Explore Collection'
    }
  ];

  categoryFeatures = [
    {
      icon: 'fas fa-leaf',
      title: 'Garden Care',
      description: 'Your bonsai tree will achieve optimal health and longevity when it\'s given loving care.'
    },
    {
      icon: 'fas fa-seedling',
      title: 'Plant Renovation',
      description: 'Our mission is to make plant parenthood as easy as we cultivate them ourselves.'
    },
    {
      icon: 'fas fa-award',
      title: 'Best Choice',
      description: 'In the Bonsai shop, we have the biggest nursery while focused on Bonsai trees.'
    },
    {
      icon: 'fas fa-truck',
      title: 'Reliable Shipping',
      description: 'We choose reliable shipping services to ensure your products are delivered in perfect condition.'
    }
  ];

  trustFeatures = [
    {
      icon: 'fas fa-shipping-fast',
      title: 'Fast Delivery',
      description: 'We are always as fast as possible'
    },
    {
      icon: 'fas fa-headset',
      title: 'Dedicated Support',
      description: 'We will always be there for you'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Safe & Secure',
      description: 'Safe payment with Paypal'
    },
    {
      icon: 'fas fa-smile',
      title: 'Customer Satisfaction',
      description: 'We always satisfy our customers'
    }
  ];

  constructor(
    private productService: ProductService,
    private blogService: BlogService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
    this.loadBlogs();
    this.startSlideshow();
  }

  loadProducts(): void {
    this.productService.getProducts({ limit: 12 }).subscribe(response => {
      if (response.success) {
        this.allProducts = response.products || response.data || [];
      }
    });

    this.productService.getFeaturedProducts(8).subscribe(response => {
      if (response.success) {
        this.featuredProducts = response.data || [];
      }
    });

    this.productService.getSaleProducts(8).subscribe(response => {
      if (response.success) {
        this.saleProducts = response.data || [];
      }
    });
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe(response => {
      if (response.success) {
        this.categories = response.data;
      }
    });
  }

  loadBlogs(): void {
    this.blogService.getRecentBlogs(3).subscribe(response => {
      if (response.success) {
        this.recentBlogs = response.data;
      }
    });
  }

  startSlideshow(): void {
    setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.heroSlides.length;
    }, 5000);
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }

  prevSlide(): void {
    this.currentSlide = this.currentSlide === 0 ? this.heroSlides.length - 1 : this.currentSlide - 1;
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.heroSlides.length;
  }

  setActiveTab(tab: 'all' | 'sales' | 'featured'): void {
    this.activeTab = tab;
  }

  get displayedProducts(): Product[] {
    switch (this.activeTab) {
      case 'sales':
        return this.saleProducts;
      case 'featured':
        return this.featuredProducts;
      default:
        return this.allProducts;
    }
  }
}
