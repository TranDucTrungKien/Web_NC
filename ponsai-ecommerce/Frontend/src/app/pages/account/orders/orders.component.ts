import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../core/models/order.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="orders-page">
      <h2>Đơn hàng của tôi</h2>
      <p class="subtitle">Quản lý và theo dõi đơn hàng</p>

      <div class="loading-state" *ngIf="isLoading">
        <div class="loader-spinner"></div>
        <p>Đang tải đơn hàng...</p>
      </div>

      <div class="empty-state" *ngIf="!isLoading && orders.length === 0">
        <i class="fas fa-box-open"></i>
        <h3>Chưa có đơn hàng</h3>
        <p>Bạn chưa có đơn hàng nào. Hãy bắt đầu mua sắm!</p>
        <a routerLink="/shop" class="btn btn-primary">Mua sắm ngay</a>
      </div>

      <div class="orders-list" *ngIf="!isLoading && orders.length > 0">
        <div class="order-card" *ngFor="let order of orders">
          <div class="order-header">
            <div class="order-info">
              <span class="order-id">Đơn hàng #{{ order._id.slice(-8).toUpperCase() }}</span>
              <span class="order-date">{{ order.createdAt | date:'dd/MM/yyyy HH:mm' }}</span>
            </div>
            <span class="order-status" [class]="getStatusClass(order.status)">
              {{ getStatusText(order.status) }}
            </span>
          </div>

          <div class="order-items">
            <div class="item" *ngFor="let item of order.items.slice(0, 3)">
              <div class="item-image">
                <img [src]="getProductImage(item)" [alt]="getProductName(item)">
              </div>
              <div class="item-info">
                <span class="item-name">{{ getProductName(item) }}</span>
                <span class="item-qty">x{{ item.quantity }}</span>
              </div>
              <span class="item-price">{{ item.price * item.quantity | number:'1.0-0' }}đ</span>
            </div>
            <div class="more-items" *ngIf="order.items.length > 3">
              +{{ order.items.length - 3 }} sản phẩm khác
            </div>
          </div>

          <div class="order-footer">
            <div class="order-total">
              <span>Tổng cộng:</span>
              <strong>{{ order.totalAmount | number:'1.0-0' }}đ</strong>
            </div>
            <div class="order-actions">
              <a [routerLink]="['/account/orders', order._id]" class="btn btn-outline">
                Xem chi tiết
              </a>
              <button 
                class="btn btn-danger" 
                *ngIf="order.status === 'pending'"
                (click)="cancelOrder(order._id)">
                Hủy đơn
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .orders-page {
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

    .order-card {
      border: 1px solid #E5E5E5;
      border-radius: 8px;
      margin-bottom: 15px;
      overflow: hidden;

      .order-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 20px;
        background-color: #F8F8F8;
        border-bottom: 1px solid #E5E5E5;

        .order-info {
          .order-id {
            font-weight: 600;
            color: #2C3E50;
            margin-right: 15px;
          }

          .order-date {
            font-size: 13px;
            color: #999999;
          }
        }

        .order-status {
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;

          &.pending {
            background-color: rgba(241, 196, 15, 0.1);
            color: #F1C40F;
          }

          &.processing {
            background-color: rgba(52, 152, 219, 0.1);
            color: #3498DB;
          }

          &.shipped {
            background-color: rgba(155, 89, 182, 0.1);
            color: #9B59B6;
          }

          &.delivered {
            background-color: rgba(39, 174, 96, 0.1);
            color: #27AE60;
          }

          &.cancelled {
            background-color: rgba(231, 76, 60, 0.1);
            color: #E74C3C;
          }
        }
      }

      .order-items {
        padding: 15px 20px;

        .item {
          display: flex;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid #F0F0F0;

          &:last-child {
            border-bottom: none;
          }

          .item-image {
            width: 50px;
            height: 50px;
            border-radius: 6px;
            overflow: hidden;
            margin-right: 15px;

            img {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }
          }

          .item-info {
            flex: 1;

            .item-name {
              display: block;
              font-size: 14px;
              color: #333333;
              margin-bottom: 3px;
            }

            .item-qty {
              font-size: 13px;
              color: #999999;
            }
          }

          .item-price {
            font-weight: 600;
            color: #2C3E50;
          }
        }

        .more-items {
          padding: 10px 0;
          font-size: 13px;
          color: #999999;
          text-align: center;
        }
      }

      .order-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 15px 20px;
        border-top: 1px solid #E5E5E5;
        background-color: #FAFAFA;

        .order-total {
          span {
            color: #666666;
            margin-right: 10px;
          }

          strong {
            font-size: 18px;
            color: #2C3E50;
          }
        }

        .order-actions {
          display: flex;
          gap: 10px;
        }
      }
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 8px 20px;
      font-size: 13px;
      font-weight: 500;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      border: none;

      &.btn-primary {
        background-color: #6B8E23;
        color: #FFFFFF;

        &:hover {
          background-color: darken(#6B8E23, 10%);
        }
      }

      &.btn-outline {
        background-color: transparent;
        border: 1px solid #E5E5E5;
        color: #666666;

        &:hover {
          border-color: #6B8E23;
          color: #6B8E23;
        }
      }

      &.btn-danger {
        background-color: #E74C3C;
        color: #FFFFFF;

        &:hover {
          background-color: darken(#E74C3C, 10%);
        }
      }
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    @media (max-width: 576px) {
      .order-card {
        .order-header {
          flex-direction: column;
          gap: 10px;
          align-items: flex-start;
        }

        .order-footer {
          flex-direction: column;
          gap: 15px;
          align-items: flex-start;
        }
      }
    }
  `]
})
export class OrdersComponent implements OnInit {
  private orderService = inject(OrderService);

  orders: Order[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.loadOrders();
  }

  isString(value: any): boolean {
    return typeof value === 'string';
  }

  isObject(value: any): boolean {
    return typeof value === 'object' && value !== null;
  }

  getProductImage(item: any): string {
    if (this.isObject(item.product)) {
      const product = item.product as any;
      return product.images?.[0]?.url || product.images?.[0] || 'assets/images/placeholder.jpg';
    }
    return item.image || 'assets/images/placeholder.jpg';
  }

  getProductName(item: any): string {
    if (this.isObject(item.product)) {
      return (item.product as any).name || '';
    }
    return item.name || '';
  }

  loadOrders(): void {
    this.orderService.getMyOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  getStatusClass(status: string): string {
    return status;
  }

  getStatusText(status: string): string {
    const statusMap: { [key: string]: string } = {
      'pending': 'Chờ xác nhận',
      'processing': 'Đang xử lý',
      'shipped': 'Đang giao hàng',
      'delivered': 'Đã giao hàng',
      'cancelled': 'Đã hủy'
    };
    return statusMap[status] || status;
  }

  cancelOrder(orderId: string): void {
    if (confirm('Bạn có chắc muốn hủy đơn hàng này?')) {
      this.orderService.cancelOrder(orderId).subscribe({
        next: () => {
          this.loadOrders();
        }
      });
    }
  }
}
