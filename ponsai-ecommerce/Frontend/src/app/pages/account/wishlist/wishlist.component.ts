import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="wishlist-page">
      <h2>Danh sách yêu thích</h2>
      <p class="subtitle">Các sản phẩm bạn đã lưu</p>

      <div class="loading-state" *ngIf="isLoading">
        <div class="loader-spinner"></div>
        <p>Đang tải...</p>
      </div>

      <div class="empty-state" *ngIf="!isLoading && wishlist.length === 0">
        <i class="fas fa-heart"></i>
        <h3>Danh sách trống</h3>
        <p>Bạn chưa thêm sản phẩm nào vào danh sách yêu thích.</p>
        <a routerLink="/shop" class="btn btn-primary">Khám phá sản phẩm</a>
      </div>

      <div class="wishlist-grid" *ngIf="!isLoading && wishlist.length > 0">
        <div class="wishlist-item" *ngFor="let product of wishlist">
          <div class="item-image">
            <a [routerLink]="['/product', product._id]">
              <img [src]="product.images[0]" [alt]="product.name">
            </a>
            <button class="remove-btn" (click)="removeFromWishlist(product._id)" title="Xóa khỏi danh sách">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="item-content">
            <a [routerLink]="['/product', product._id]" class="item-name">{{ product.name }}</a>
            <div class="item-price">
              <span class="price-original" *ngIf="product.salePrice">
                {{ product.price | number:'1.0-0' }}đ
              </span>
              <span class="price-current">
                {{ product.salePrice || product.price | number:'1.0-0' }}đ
              </span>
            </div>
            <div class="item-stock" [class.out-of-stock]="product.stock === 0">
              <span *ngIf="product.stock > 0">Còn hàng</span>
              <span *ngIf="product.stock === 0">Hết hàng</span>
            </div>
            <button 
              class="btn btn-primary add-to-cart"
              [disabled]="product.stock === 0"
              (click)="addToCart(product)">
              <i class="fas fa-shopping-cart"></i> Thêm vào giỏ
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .wishlist-page {
      h2 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 24px;
        color: #2C3E50;
        margin-bottom: 5px;
      }

      .subtitle {
        font-size: 14px;
        color: #666666;
        margin-bottom: 30px;
      }
    }

    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;

      .loader-spinner {
        width: 40px;
        height: 40px;
        border: 3px solid #E5E5E5;
        border-top-color: #6B8E23;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }

      p {
        margin-top: 15px;
        color: #666666;
      }
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;

      i {
        font-size: 60px;
        color: #E5E5E5;
        margin-bottom: 20px;
      }

      h3 {
        font-size: 18px;
        color: #2C3E50;
        margin-bottom: 10px;
      }

      p {
        color: #666666;
        margin-bottom: 20px;
      }
    }

    .wishlist-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 20px;
    }

    .wishlist-item {
      background-color: #FFFFFF;
      border: 1px solid #E5E5E5;
      border-radius: 8px;
      overflow: hidden;
      transition: box-shadow 0.3s ease;

      &:hover {
        box-shadow: 0 4px 15px rgba(0,0,0,0.08);
      }

      .item-image {
        position: relative;
        height: 180px;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        &:hover img {
          transform: scale(1.05);
        }

        .remove-btn {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background-color: rgba(255,255,255,0.9);
          border: none;
          color: #E74C3C;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          opacity: 0;

          &:hover {
            background-color: #E74C3C;
            color: #FFFFFF;
          }
        }

        &:hover .remove-btn {
          opacity: 1;
        }
      }

      .item-content {
        padding: 15px;

        .item-name {
          display: block;
          font-size: 14px;
          font-weight: 500;
          color: #2C3E50;
          text-decoration: none;
          margin-bottom: 8px;
          line-height: 1.4;

          &:hover {
            color: #6B8E23;
          }
        }

        .item-price {
          margin-bottom: 8px;

          .price-original {
            font-size: 12px;
            color: #999999;
            text-decoration: line-through;
            margin-right: 8px;
          }

          .price-current {
            font-size: 16px;
            font-weight: 600;
            color: #2C3E50;
          }
        }

        .item-stock {
          font-size: 12px;
          color: #27AE60;
          margin-bottom: 12px;

          &.out-of-stock {
            color: #E74C3C;
          }
        }

        .add-to-cart {
          width: 100%;
          padding: 10px;
          font-size: 13px;

          i {
            margin-right: 6px;
          }
        }
      }
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      border: none;

      &.btn-primary {
        background-color: #6B8E23;
        color: #FFFFFF;

        &:hover:not(:disabled) {
          background-color: darken(#6B8E23, 10%);
        }

        &:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      }
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class WishlistComponent implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  wishlist: Product[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadWishlist();
  }

  loadWishlist(): void {
    // Get wishlist from localStorage
    const wishlistIds = JSON.parse(localStorage.getItem('wishlist') || '[]');
    
    if (wishlistIds.length === 0) {
      this.isLoading = false;
      return;
    }

    // Load product details for each wishlist item
    let loadedCount = 0;
    wishlistIds.forEach((id: string) => {
      this.productService.getProductById(id).subscribe({
        next: (response) => {
          this.wishlist.push(response.data);
          loadedCount++;
          if (loadedCount === wishlistIds.length) {
            this.isLoading = false;
          }
        },
        error: () => {
          loadedCount++;
          if (loadedCount === wishlistIds.length) {
            this.isLoading = false;
          }
        }
      });
    });
  }

  removeFromWishlist(productId: string): void {
    const wishlistIds = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const updatedIds = wishlistIds.filter((id: string) => id !== productId);
    localStorage.setItem('wishlist', JSON.stringify(updatedIds));
    this.wishlist = this.wishlist.filter(p => p._id !== productId);
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product._id, 1).subscribe({
      next: () => {
        alert('Đã thêm vào giỏ hàng!');
      }
    });
  }
}
