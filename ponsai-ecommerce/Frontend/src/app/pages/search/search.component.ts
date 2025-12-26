import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="search-page">
      <div class="container">
        <!-- Search Header -->
        <div class="search-header">
          <h1>Kết quả tìm kiếm</h1>
          <div class="search-box">
            <input 
              type="text" 
              [(ngModel)]="searchQuery" 
              placeholder="Tìm kiếm sản phẩm..."
              (keyup.enter)="performSearch()">
            <button class="search-btn" (click)="performSearch()">
              <i class="fas fa-search"></i>
            </button>
          </div>
        </div>

        <!-- Loading State -->
        <div class="loading-state" *ngIf="isLoading">
          <div class="loader-spinner"></div>
          <p>Đang tìm kiếm...</p>
        </div>

        <!-- Search Results -->
        <div class="search-results" *ngIf="!isLoading">
          <div class="results-info" *ngIf="searchQuery">
            <span *ngIf="products.length > 0">
              Tìm thấy <strong>{{ totalProducts }}</strong> sản phẩm cho "{{ searchQuery }}"
            </span>
            <span *ngIf="products.length === 0">
              Không tìm thấy sản phẩm nào cho "{{ searchQuery }}"
            </span>
          </div>

          <!-- Products Grid -->
          <div class="products-grid" *ngIf="products.length > 0">
            <div class="product-card" *ngFor="let product of products">
              <div class="product-image">
                <a [routerLink]="['/product', product._id]">
                  <img [src]="product.images[0]" [alt]="product.name">
                </a>
                <div class="badges">
                  <span class="badge sale" *ngIf="product.salePrice">Sale</span>
                  <span class="badge hot" *ngIf="product.isFeatured">Hot</span>
                </div>
                <div class="product-actions">
                  <button class="action-btn" title="Thêm vào giỏ hàng">
                    <i class="fas fa-shopping-cart"></i>
                  </button>
                  <a [routerLink]="['/product', product._id]" class="action-btn" title="Xem chi tiết">
                    <i class="fas fa-eye"></i>
                  </a>
                  <button class="action-btn" title="Yêu thích">
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
              <div class="product-content">
                <h3 class="product-name">
                  <a [routerLink]="['/product', product._id]">{{ product.name }}</a>
                </h3>
                <div class="product-price">
                  <span class="price-original" *ngIf="product.salePrice">
                    {{ product.price | number:'1.0-0' }}đ
                  </span>
                  <span class="price-current" [class.sale]="product.salePrice">
                    {{ product.salePrice || product.price | number:'1.0-0' }}đ
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div class="empty-state" *ngIf="products.length === 0 && searchQuery">
            <i class="fas fa-search"></i>
            <h3>Không tìm thấy kết quả</h3>
            <p>Hãy thử tìm kiếm với từ khóa khác hoặc xem các sản phẩm gợi ý bên dưới.</p>
          </div>

          <!-- Pagination -->
          <div class="pagination" *ngIf="totalPages > 1">
            <button 
              class="page-btn" 
              [disabled]="currentPage === 1"
              (click)="changePage(currentPage - 1)">
              <i class="fas fa-chevron-left"></i>
            </button>
            <button 
              *ngFor="let page of [].constructor(totalPages); let i = index"
              class="page-btn"
              [class.active]="currentPage === i + 1"
              (click)="changePage(i + 1)">
              {{ i + 1 }}
            </button>
            <button 
              class="page-btn" 
              [disabled]="currentPage === totalPages"
              (click)="changePage(currentPage + 1)">
              <i class="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        <!-- Suggestions -->
        <div class="suggestions" *ngIf="!isLoading && !searchQuery">
          <h3>Từ khóa phổ biến</h3>
          <div class="suggestion-tags">
            <button class="tag" (click)="searchFor('Bonsai')">Bonsai</button>
            <button class="tag" (click)="searchFor('Tùng')">Tùng</button>
            <button class="tag" (click)="searchFor('Mai')">Mai</button>
            <button class="tag" (click)="searchFor('Đa')">Đa</button>
            <button class="tag" (click)="searchFor('Linh sam')">Linh sam</button>
            <button class="tag" (click)="searchFor('Chậu')">Chậu</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .search-page {
      padding: 40px 0 60px;
      min-height: 60vh;

      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 15px;
      }
    }

    .search-header {
      text-align: center;
      margin-bottom: 40px;

      h1 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 36px;
        color: #2C3E50;
        margin-bottom: 25px;
      }

      .search-box {
        display: flex;
        max-width: 600px;
        margin: 0 auto;
        box-shadow: 0 5px 20px rgba(0,0,0,0.1);
        border-radius: 50px;
        overflow: hidden;

        input {
          flex: 1;
          padding: 15px 25px;
          border: none;
          font-size: 16px;

          &:focus {
            outline: none;
          }

          &::placeholder {
            color: #999999;
          }
        }

        .search-btn {
          width: 60px;
          background-color: #6B8E23;
          border: none;
          color: #FFFFFF;
          font-size: 18px;
          cursor: pointer;
          transition: background-color 0.3s ease;

          &:hover {
            background-color: darken(#6B8E23, 10%);
          }
        }
      }
    }

    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 200px;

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

    .results-info {
      margin-bottom: 25px;
      font-size: 14px;
      color: #666666;

      strong {
        color: #6B8E23;
      }
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 25px;
    }

    .product-card {
      background-color: #FFFFFF;
      border-radius: 10px;
      overflow: hidden;
      transition: all 0.3s ease;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(0,0,0,0.1);

        .product-actions {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .product-image {
        position: relative;
        height: 220px;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        &:hover img {
          transform: scale(1.08);
        }

        .badges {
          position: absolute;
          top: 10px;
          left: 10px;
          display: flex;
          flex-direction: column;
          gap: 5px;

          .badge {
            padding: 4px 10px;
            font-size: 11px;
            font-weight: 600;
            text-transform: uppercase;
            border-radius: 3px;
            color: #FFFFFF;

            &.sale { background-color: #E74C3C; }
            &.hot { background-color: #E67E22; }
          }
        }

        .product-actions {
          position: absolute;
          bottom: 15px;
          left: 50%;
          transform: translateX(-50%) translateY(10px);
          display: flex;
          gap: 8px;
          opacity: 0;
          transition: all 0.3s ease;

          .action-btn {
            width: 38px;
            height: 38px;
            border-radius: 50%;
            background-color: #FFFFFF;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            text-decoration: none;
            color: #333333;
            font-size: 14px;

            &:hover {
              background-color: #6B8E23;
              color: #FFFFFF;
            }
          }
        }
      }

      .product-content {
        padding: 15px;

        .product-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 17px;
          margin-bottom: 10px;
          line-height: 1.3;

          a {
            color: #2C3E50;
            text-decoration: none;

            &:hover {
              color: #6B8E23;
            }
          }
        }

        .product-price {
          display: flex;
          align-items: center;
          gap: 10px;

          .price-original {
            font-size: 14px;
            color: #999999;
            text-decoration: line-through;
          }

          .price-current {
            font-size: 17px;
            font-weight: 600;
            color: #2C3E50;

            &.sale {
              color: #E74C3C;
            }
          }
        }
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
      }
    }

    .pagination {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
      margin-top: 40px;

      .page-btn {
        width: 40px;
        height: 40px;
        border: 1px solid #E5E5E5;
        border-radius: 6px;
        background-color: #FFFFFF;
        font-size: 14px;
        color: #666666;
        cursor: pointer;
        transition: all 0.3s ease;

        &:hover:not(:disabled), &.active {
          background-color: #6B8E23;
          border-color: #6B8E23;
          color: #FFFFFF;
        }

        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      }
    }

    .suggestions {
      text-align: center;
      padding: 40px 0;

      h3 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 24px;
        color: #2C3E50;
        margin-bottom: 20px;
      }

      .suggestion-tags {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 10px;

        .tag {
          padding: 10px 20px;
          background-color: #F5F5F5;
          border: 1px solid #E5E5E5;
          border-radius: 25px;
          font-size: 14px;
          color: #666666;
          cursor: pointer;
          transition: all 0.3s ease;

          &:hover {
            background-color: #6B8E23;
            border-color: #6B8E23;
            color: #FFFFFF;
          }
        }
      }
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    @media (max-width: 992px) {
      .products-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (max-width: 768px) {
      .search-header h1 {
        font-size: 28px;
      }

      .products-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
      }
    }

    @media (max-width: 576px) {
      .product-card .product-image {
        height: 180px;
      }
    }
  `]
})
export class SearchComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  searchQuery = '';
  products: Product[] = [];
  isLoading = false;
  currentPage = 1;
  totalPages = 1;
  totalProducts = 0;

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['q']) {
        this.searchQuery = params['q'];
        this.performSearch();
      }
    });
  }

  performSearch(): void {
    if (!this.searchQuery.trim()) return;

    this.isLoading = true;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: this.searchQuery },
      queryParamsHandling: 'merge'
    });

    this.productService.getProducts({
      search: this.searchQuery,
      page: this.currentPage,
      limit: 12
    }).subscribe({
      next: (response) => {
        this.products = response.products || response.data || [];
        this.totalProducts = response.total || 0;
        this.totalPages = response.totalPages || 1;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  searchFor(query: string): void {
    this.searchQuery = query;
    this.currentPage = 1;
    this.performSearch();
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.performSearch();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
