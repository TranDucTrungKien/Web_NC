import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { Product } from '../../core/models/product.model';
import { Category } from '../../core/models/category.model';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="category-page">
      <div class="container">
        <!-- Breadcrumb -->
        <div class="breadcrumb">
          <a routerLink="/">Trang chủ</a>
          <span>/</span>
          <a routerLink="/shop">Cửa hàng</a>
          <span>/</span>
          <span class="current">{{ category?.name }}</span>
        </div>

        <!-- Category Header -->
        <div class="category-header" *ngIf="category">
          <div class="category-image" *ngIf="category.image">
            <img [src]="category.image" [alt]="category.name">
            <div class="overlay">
              <h1>{{ category.name }}</h1>
              <p>{{ category.description }}</p>
              <span class="product-count">{{ totalProducts }} sản phẩm</span>
            </div>
          </div>
        </div>

        <!-- Loading State -->
        <div class="loading-state" *ngIf="isLoading">
          <div class="loader-spinner"></div>
          <p>Đang tải sản phẩm...</p>
        </div>

        <!-- Products Grid -->
        <div class="products-section" *ngIf="!isLoading">
          <div class="section-header">
            <div class="results-info">
              Hiển thị {{ products.length }} / {{ totalProducts }} sản phẩm
            </div>
            <div class="sort-options">
              <label>Sắp xếp:</label>
              <select (change)="onSortChange($event)">
                <option value="newest">Mới nhất</option>
                <option value="price-asc">Giá: Thấp đến Cao</option>
                <option value="price-desc">Giá: Cao đến Thấp</option>
                <option value="name">Tên A-Z</option>
              </select>
            </div>
          </div>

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
          <div class="empty-state" *ngIf="products.length === 0">
            <i class="fas fa-leaf"></i>
            <h3>Không có sản phẩm</h3>
            <p>Danh mục này chưa có sản phẩm nào.</p>
            <a routerLink="/shop" class="btn btn-primary">Xem tất cả sản phẩm</a>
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
      </div>
    </div>
  `,
  styles: [`
    .category-page {
      padding: 40px 0 60px;

      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 15px;
      }
    }

    .breadcrumb {
      margin-bottom: 25px;
      font-size: 14px;
      color: #666666;

      a {
        color: #666666;
        text-decoration: none;

        &:hover {
          color: #6B8E23;
        }
      }

      span {
        margin: 0 8px;
      }

      .current {
        color: #333333;
      }
    }

    .category-header {
      margin-bottom: 40px;

      .category-image {
        position: relative;
        height: 300px;
        border-radius: 12px;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6));
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: #FFFFFF;
          padding: 20px;

          h1 {
            font-family: 'Cormorant Garamond', serif;
            font-size: 42px;
            margin-bottom: 10px;
          }

          p {
            font-size: 16px;
            max-width: 600px;
            margin-bottom: 15px;
            opacity: 0.9;
          }

          .product-count {
            font-size: 14px;
            padding: 6px 16px;
            background-color: rgba(255,255,255,0.2);
            border-radius: 20px;
          }
        }
      }
    }

    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 300px;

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

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 25px;
      padding-bottom: 15px;
      border-bottom: 1px solid #E5E5E5;

      .results-info {
        font-size: 14px;
        color: #666666;
      }

      .sort-options {
        display: flex;
        align-items: center;
        gap: 10px;

        label {
          font-size: 14px;
          color: #666666;
        }

        select {
          padding: 8px 30px 8px 12px;
          border: 1px solid #E5E5E5;
          border-radius: 6px;
          font-size: 14px;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 10px center;
          cursor: pointer;

          &:focus {
            outline: none;
            border-color: #6B8E23;
          }
        }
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
        margin-bottom: 25px;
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

    .btn {
      display: inline-flex;
      align-items: center;
      padding: 12px 25px;
      font-size: 14px;
      font-weight: 500;
      border-radius: 6px;
      text-decoration: none;
      transition: all 0.3s ease;
      border: none;
      cursor: pointer;

      &.btn-primary {
        background-color: #6B8E23;
        color: #FFFFFF;

        &:hover {
          background-color: darken(#6B8E23, 10%);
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
      .category-header .category-image {
        height: 200px;

        .overlay h1 {
          font-size: 32px;
        }
      }

      .section-header {
        flex-direction: column;
        gap: 15px;
        align-items: flex-start;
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
export class CategoryComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);

  category: Category | null = null;
  products: Product[] = [];
  isLoading = true;
  currentPage = 1;
  totalPages = 1;
  totalProducts = 0;
  sortBy = 'newest';

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      this.loadCategory(slug);
    });
  }

  loadCategory(slug: string): void {
    this.categoryService.getCategoryBySlug(slug).subscribe({
      next: (response) => {
        this.category = response.data;
        this.loadProducts();
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  loadProducts(): void {
    if (!this.category) return;

    this.isLoading = true;
    this.productService.getProducts({
      category: this.category._id,
      page: this.currentPage,
      limit: 12,
      sort: this.sortBy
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

  onSortChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.sortBy = select.value;
    this.currentPage = 1;
    this.loadProducts();
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadProducts();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
