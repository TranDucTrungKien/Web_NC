import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="product-card">
      <div class="product-badges">
        <span class="badge badge-sale" *ngIf="product.isOnSale">Sale</span>
        <span class="badge badge-hot" *ngIf="product.isHot">Hot</span>
      </div>
      
      <div class="product-image">
        <a [routerLink]="['/product', product.slug]">
          <img [src]="productImage" [alt]="product.name">
        </a>
        <div class="product-actions">
          <button class="action-btn" title="Add to Cart" (click)="addToCart()">
            <i class="fas fa-shopping-cart"></i>
          </button>
          <button class="action-btn" title="Quick View" (click)="quickView()">
            <i class="fas fa-eye"></i>
          </button>
          <button class="action-btn" title="Add to Wishlist" (click)="addToWishlist()">
            <i class="fas fa-heart"></i>
          </button>
        </div>
      </div>
      
      <div class="product-info">
        <h3 class="product-name">
          <a [routerLink]="['/product', product.slug]">{{ product.name }}</a>
        </h3>
        <div class="product-price">
          <span class="price-original" *ngIf="product.salePrice && product.salePrice < product.price">
            \${{ product.price | number:'1.2-2' }}
          </span>
          <span class="price-current" [class.sale]="product.salePrice && product.salePrice < product.price">
            \${{ (product.salePrice || product.price) | number:'1.2-2' }}
          </span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-card {
      position: relative;
      background-color: #fff;
      border-radius: 8px;
      overflow: hidden;
      transition: all 0.3s ease;

      &:hover {
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);

        .product-actions {
          opacity: 1;
          transform: translateX(0);
        }

        .product-image img {
          transform: scale(1.05);
        }
      }
    }

    .product-badges {
      position: absolute;
      top: 15px;
      left: 15px;
      z-index: 2;
      display: flex;
      flex-direction: column;
      gap: 5px;

      .badge {
        display: inline-block;
        padding: 4px 12px;
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        border-radius: 3px;

        &-sale {
          background-color: #E74C3C;
          color: white;
        }

        &-hot {
          background-color: #E67E22;
          color: white;
        }
      }
    }

    .product-image {
      position: relative;
      height: 280px;
      overflow: hidden;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }
    }

    .product-actions {
      position: absolute;
      top: 15px;
      right: 15px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      opacity: 0;
      transform: translateX(20px);
      transition: all 0.3s ease;

      .action-btn {
        width: 40px;
        height: 40px;
        border: none;
        background-color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;

        i {
          font-size: 14px;
          color: #333;
        }

        &:hover {
          background-color: #6B8E23;

          i {
            color: white;
          }
        }
      }
    }

    .product-info {
      padding: 20px 15px;
      text-align: center;

      .product-name {
        font-size: 14px;
        font-weight: 500;
        margin-bottom: 10px;
        line-height: 1.4;

        a {
          color: #2C3E50;
          text-decoration: none;
          transition: color 0.3s ease;

          &:hover {
            color: #6B8E23;
          }
        }
      }

      .product-price {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 10px;

        .price-original {
          font-size: 14px;
          color: #999;
          text-decoration: line-through;
        }

        .price-current {
          font-size: 16px;
          font-weight: 600;
          color: #2C3E50;

          &.sale {
            color: #E74C3C;
          }
        }
      }
    }

    @media (max-width: 768px) {
      .product-image {
        height: 220px;
      }

      .product-actions {
        opacity: 1;
        transform: translateX(0);
      }
    }
  `]
})
export class ProductCardComponent {
  @Input() product!: Product;

  constructor(
    private cartService: CartService,
    private authService: AuthService
  ) {}

  get productImage(): string {
    if (this.product.images && this.product.images.length > 0) {
      const primaryImage = this.product.images.find(img => img.isPrimary);
      return primaryImage ? primaryImage.url : this.product.images[0].url;
    }
    return 'assets/images/products/default.jpg';
  }

  addToCart(): void {
    if (this.authService.isLoggedIn()) {
      this.cartService.addToCart(this.product._id, 1).subscribe({
        next: () => {
          alert('Product added to cart!');
        },
        error: (err) => {
          console.error('Error adding to cart:', err);
          alert('Failed to add product to cart');
        }
      });
    } else {
      this.cartService.addToLocalCart(this.product, 1);
      alert('Product added to cart!');
    }
  }

  quickView(): void {
    // Implement quick view modal
    // TODO: Implement quick view modal functionality
  }

  addToWishlist(): void {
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
}
