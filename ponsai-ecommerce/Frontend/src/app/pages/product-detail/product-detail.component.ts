import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { Product } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ProductCardComponent],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  relatedProducts: Product[] = [];
  selectedImage = '';
  quantity = 1;
  activeTab: 'description' | 'specifications' | 'reviews' = 'description';
  isLoading = true;
  
  // Review form
  reviewRating = 5;
  reviewComment = '';
  isSubmittingReview = false;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    public authService: AuthService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      if (slug) {
        this.loadProduct(slug);
      }
    });
  }

  loadProduct(slug: string): void {
    this.isLoading = true;
    this.productService.getProductBySlug(slug).subscribe({
      next: (response) => {
        if (response.success) {
          this.product = response.data;
          this.selectedImage = this.getMainImage();
          this.loadRelatedProducts();
        }
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  loadRelatedProducts(): void {
    if (this.product) {
      this.productService.getRelatedProducts(this.product._id, 4).subscribe(response => {
        if (response.success) {
          this.relatedProducts = response.data;
        }
      });
    }
  }

  getMainImage(): string {
    if (this.product?.images && this.product.images.length > 0) {
      const primaryImage = this.product.images.find(img => img.isPrimary);
      return primaryImage ? primaryImage.url : this.product.images[0].url;
    }
    return 'assets/images/products/default.jpg';
  }

  selectImage(imageUrl: string): void {
    this.selectedImage = imageUrl;
  }

  incrementQuantity(): void {
    if (this.product && this.quantity < this.product.stock) {
      this.quantity++;
    }
  }

  decrementQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    if (!this.product) return;

    if (this.authService.isLoggedIn()) {
      this.cartService.addToCart(this.product._id, this.quantity).subscribe({
        next: () => {
          alert('Product added to cart!');
        },
        error: (err) => {
          console.error('Error adding to cart:', err);
          alert('Failed to add product to cart');
        }
      });
    } else {
      this.cartService.addToLocalCart(this.product, this.quantity);
      alert('Product added to cart!');
    }
  }

  addToWishlist(): void {
    if (!this.product) return;

    if (this.authService.isLoggedIn()) {
      this.authService.addToWishlist(this.product._id).subscribe({
        next: () => {
          alert('Product added to wishlist!');
        },
        error: (err) => {
          console.error('Error adding to wishlist:', err);
          alert('Failed to add product to wishlist');
        }
      });
    } else {
      alert('Please login to add items to wishlist');
    }
  }

  setActiveTab(tab: 'description' | 'specifications' | 'reviews'): void {
    this.activeTab = tab;
  }

  submitReview(): void {
    if (!this.product || !this.reviewComment.trim()) return;

    this.isSubmittingReview = true;
    this.productService.addReview(this.product._id, this.reviewRating, this.reviewComment).subscribe({
      next: (response) => {
        if (response.success) {
          this.product = response.data;
          this.reviewComment = '';
          this.reviewRating = 5;
          alert('Review submitted successfully!');
        }
        this.isSubmittingReview = false;
      },
      error: () => {
        alert('Failed to submit review. Please try again.');
        this.isSubmittingReview = false;
      }
    });
  }

  get discountPercentage(): number {
    if (this.product?.salePrice && this.product.price > this.product.salePrice) {
      return Math.round(((this.product.price - this.product.salePrice) / this.product.price) * 100);
    }
    return 0;
  }

  getStarArray(rating: number): string[] {
    const stars: string[] = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('fas fa-star');
    }
    if (hasHalfStar) {
      stars.push('fas fa-star-half-alt');
    }
    while (stars.length < 5) {
      stars.push('far fa-star');
    }
    return stars;
  }
}
