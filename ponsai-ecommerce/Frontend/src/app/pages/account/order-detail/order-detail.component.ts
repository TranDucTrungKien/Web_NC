import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../core/models/order.model';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="order-detail" *ngIf="!isLoading && order">
      <div class="detail-header">
        <div class="header-left">
          <a routerLink="/account/orders" class="back-link">
            <i class="fas fa-arrow-left"></i> Quay lại
          </a>
          <h2>Chi tiết đơn hàng #{{ order.orderNumber }}</h2>
          <span class="order-date">Đặt ngày {{ order.createdAt | date:'dd/MM/yyyy HH:mm' }}</span>
        </div>
        <div class="header-right">
          <span class="status-badge" [ngClass]="getStatusClass(order.status)">
            {{ getStatusText(order.status) }}
          </span>
        </div>
      </div>

      <!-- Order Progress -->
      <div class="order-progress">
        <div class="progress-step" 
             *ngFor="let step of orderSteps; let i = index"
             [class.active]="isStepActive(step.status)"
             [class.completed]="isStepCompleted(step.status)">
          <div class="step-icon">
            <i [class]="step.icon"></i>
          </div>
          <div class="step-info">
            <span class="step-title">{{ step.title }}</span>
            <span class="step-date" *ngIf="getStepDate(step.status)">
              {{ getStepDate(step.status) | date:'dd/MM HH:mm' }}
            </span>
          </div>
          <div class="step-line" *ngIf="i < orderSteps.length - 1"></div>
        </div>
      </div>

      <div class="detail-content">
        <div class="content-left">
          <!-- Products List -->
          <div class="section products-section">
            <h3>Sản phẩm đã đặt</h3>
            <div class="product-list">
              <div class="product-item" *ngFor="let item of order.items">
                <div class="product-image">
                  <img [src]="getProductImage(item)" [alt]="getProductName(item)">
                </div>
                <div class="product-info">
                  <h4>{{ getProductName(item) }}</h4>
                  <p class="product-variant" *ngIf="item.variant">Phân loại: {{ item.variant }}</p>
                  <p class="product-quantity">Số lượng: {{ item.quantity }}</p>
                </div>
                <div class="product-price">
                  {{ item.price * item.quantity | number:'1.0-0' }}đ
                </div>
              </div>
            </div>
          </div>

          <!-- Shipping Info -->
          <div class="section shipping-section">
            <h3>Thông tin giao hàng</h3>
            <div class="info-grid">
              <div class="info-item">
                <span class="label">Người nhận:</span>
                <span class="value">{{ order.shippingAddress?.fullName }}</span>
              </div>
              <div class="info-item">
                <span class="label">Số điện thoại:</span>
                <span class="value">{{ order.shippingAddress?.phone }}</span>
              </div>
              <div class="info-item full-width">
                <span class="label">Địa chỉ:</span>
                <span class="value">
                  {{ order.shippingAddress?.address }}, 
                  {{ order.shippingAddress?.ward }}, 
                  {{ order.shippingAddress?.district }}, 
                  {{ order.shippingAddress?.city }}
                </span>
              </div>
              <div class="info-item" *ngIf="order.note">
                <span class="label">Ghi chú:</span>
                <span class="value">{{ order.note }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="content-right">
          <!-- Payment Summary -->
          <div class="section payment-section">
            <h3>Thanh toán</h3>
            <div class="payment-method" *ngIf="order.paymentMethod">
              <i [class]="getPaymentIcon(order.paymentMethod)"></i>
              <span>{{ getPaymentText(order.paymentMethod) }}</span>
              <span class="payment-status" [class.paid]="order.isPaid">
                {{ order.isPaid ? 'Đã thanh toán' : 'Chưa thanh toán' }}
              </span>
            </div>

            <div class="summary-list">
              <div class="summary-item">
                <span>Tạm tính:</span>
                <span>{{ order.subtotal | number:'1.0-0' }}đ</span>
              </div>
              <div class="summary-item">
                <span>Phí vận chuyển:</span>
                <span>{{ order.shippingFee | number:'1.0-0' }}đ</span>
              </div>
              <div class="summary-item" *ngIf="order.discount && order.discount > 0">
                <span>Giảm giá:</span>
                <span class="discount">-{{ order.discount | number:'1.0-0' }}đ</span>
              </div>
              <div class="summary-item total">
                <span>Tổng cộng:</span>
                <span>{{ order.totalAmount | number:'1.0-0' }}đ</span>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="section actions-section">
            <button class="btn btn-outline" *ngIf="order.status === 'pending'" (click)="cancelOrder()">
              <i class="fas fa-times"></i> Hủy đơn hàng
            </button>
            <button class="btn btn-primary" *ngIf="order.status === 'delivered'" (click)="reorder()">
              <i class="fas fa-redo"></i> Đặt lại
            </button>
            <a routerLink="/contact" class="btn btn-text">
              <i class="fas fa-headset"></i> Liên hệ hỗ trợ
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div class="loading-state" *ngIf="isLoading">
      <div class="loader-spinner"></div>
      <p>Đang tải thông tin đơn hàng...</p>
    </div>

    <!-- Not Found -->
    <div class="not-found" *ngIf="!isLoading && !order">
      <i class="fas fa-box-open"></i>
      <h3>Không tìm thấy đơn hàng</h3>
      <p>Đơn hàng bạn đang tìm không tồn tại hoặc đã bị hủy.</p>
      <a routerLink="/account/orders" class="btn btn-primary">Xem các đơn hàng</a>
    </div>
  `,
  styles: [`
    .order-detail {
      .detail-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 30px;
        padding-bottom: 20px;
        border-bottom: 1px solid #E5E5E5;

        .header-left {
          .back-link {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-size: 14px;
            color: #6B8E23;
            text-decoration: none;
            margin-bottom: 10px;

            &:hover {
              text-decoration: underline;
            }
          }

          h2 {
            font-family: 'Cormorant Garamond', serif;
            font-size: 26px;
            color: #2C3E50;
            margin-bottom: 5px;
          }

          .order-date {
            font-size: 14px;
            color: #666666;
          }
        }

        .status-badge {
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 500;

          &.pending {
            background-color: #FFF3CD;
            color: #856404;
          }
          &.confirmed {
            background-color: #D4EDDA;
            color: #155724;
          }
          &.processing {
            background-color: #CCE5FF;
            color: #004085;
          }
          &.shipping {
            background-color: #E2E3E5;
            color: #383D41;
          }
          &.delivered {
            background-color: #D4EDDA;
            color: #155724;
          }
          &.cancelled {
            background-color: #F8D7DA;
            color: #721C24;
          }
        }
      }
    }

    .order-progress {
      display: flex;
      justify-content: space-between;
      padding: 30px;
      background-color: #F8F9FA;
      border-radius: 10px;
      margin-bottom: 30px;
      position: relative;

      .progress-step {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        position: relative;
        flex: 1;

        .step-icon {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          background-color: #E5E5E5;
          color: #999999;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          margin-bottom: 10px;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
        }

        .step-info {
          .step-title {
            display: block;
            font-size: 13px;
            font-weight: 500;
            color: #666666;
            margin-bottom: 3px;
          }

          .step-date {
            font-size: 11px;
            color: #999999;
          }
        }

        .step-line {
          position: absolute;
          top: 22px;
          left: 50%;
          width: 100%;
          height: 2px;
          background-color: #E5E5E5;
          z-index: 1;
        }

        &.active, &.completed {
          .step-icon {
            background-color: #6B8E23;
            color: #FFFFFF;
          }

          .step-info .step-title {
            color: #2C3E50;
          }
        }

        &.completed .step-line {
          background-color: #6B8E23;
        }
      }
    }

    .detail-content {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 30px;
    }

    .section {
      background-color: #FFFFFF;
      border-radius: 10px;
      padding: 25px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);
      margin-bottom: 20px;

      h3 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 20px;
        color: #2C3E50;
        margin-bottom: 20px;
        padding-bottom: 15px;
        border-bottom: 1px solid #E5E5E5;
      }
    }

    .products-section {
      .product-list {
        .product-item {
          display: flex;
          gap: 15px;
          padding: 15px 0;
          border-bottom: 1px solid #F0F0F0;

          &:last-child {
            border-bottom: none;
          }

          .product-image {
            width: 80px;
            height: 80px;
            border-radius: 8px;
            overflow: hidden;
            flex-shrink: 0;

            img {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }
          }

          .product-info {
            flex: 1;

            h4 {
              font-size: 15px;
              color: #2C3E50;
              margin-bottom: 5px;
            }

            p {
              font-size: 13px;
              color: #666666;
              margin-bottom: 3px;
            }
          }

          .product-price {
            font-weight: 600;
            color: #6B8E23;
            white-space: nowrap;
          }
        }
      }
    }

    .shipping-section {
      .info-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;

        .info-item {
          &.full-width {
            grid-column: 1 / -1;
          }

          .label {
            display: block;
            font-size: 12px;
            color: #999999;
            margin-bottom: 5px;
          }

          .value {
            font-size: 14px;
            color: #2C3E50;
          }
        }
      }
    }

    .payment-section {
      .payment-method {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 15px;
        background-color: #F8F9FA;
        border-radius: 8px;
        margin-bottom: 20px;

        i {
          font-size: 20px;
          color: #6B8E23;
        }

        span:first-of-type {
          flex: 1;
          font-size: 14px;
          color: #2C3E50;
        }

        .payment-status {
          font-size: 12px;
          padding: 4px 10px;
          border-radius: 12px;
          background-color: #FFF3CD;
          color: #856404;

          &.paid {
            background-color: #D4EDDA;
            color: #155724;
          }
        }
      }

      .summary-list {
        .summary-item {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          font-size: 14px;
          color: #666666;
          border-bottom: 1px solid #F0F0F0;

          .discount {
            color: #E74C3C;
          }

          &.total {
            border-bottom: none;
            padding-top: 15px;
            font-size: 16px;
            font-weight: 600;
            color: #2C3E50;

            span:last-child {
              color: #6B8E23;
            }
          }
        }
      }
    }

    .actions-section {
      display: flex;
      flex-direction: column;
      gap: 12px;

      .btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 12px 20px;
        font-size: 14px;
        font-weight: 500;
        border-radius: 6px;
        text-decoration: none;
        cursor: pointer;
        transition: all 0.3s ease;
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
          border: 1px solid #E74C3C;
          color: #E74C3C;

          &:hover {
            background-color: #E74C3C;
            color: #FFFFFF;
          }
        }

        &.btn-text {
          background-color: transparent;
          color: #666666;

          &:hover {
            color: #6B8E23;
          }
        }
      }
    }

    .loading-state, .not-found {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 300px;
      text-align: center;

      .loader-spinner {
        width: 40px;
        height: 40px;
        border: 3px solid #E5E5E5;
        border-top-color: #6B8E23;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }

      i {
        font-size: 50px;
        color: #E5E5E5;
        margin-bottom: 15px;
      }

      h3 {
        font-size: 18px;
        color: #2C3E50;
        margin-bottom: 8px;
      }

      p {
        color: #666666;
        margin: 10px 0 20px;
      }

      .btn {
        display: inline-flex;
        align-items: center;
        padding: 12px 25px;
        background-color: #6B8E23;
        color: #FFFFFF;
        font-size: 14px;
        font-weight: 500;
        border-radius: 6px;
        text-decoration: none;
        transition: all 0.3s ease;

        &:hover {
          background-color: darken(#6B8E23, 10%);
        }
      }
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    @media (max-width: 992px) {
      .detail-content {
        grid-template-columns: 1fr;
      }

      .order-progress {
        flex-wrap: wrap;
        gap: 20px;

        .progress-step {
          flex: 0 0 45%;

          .step-line {
            display: none;
          }
        }
      }
    }

    @media (max-width: 576px) {
      .order-detail .detail-header {
        flex-direction: column;
        gap: 15px;
      }

      .order-progress .progress-step {
        flex: 0 0 100%;
      }
    }
  `]
})
export class OrderDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);

  order: Order | null = null;
  isLoading = true;
  orderSteps = [
    { status: 'pending', title: 'Chờ xác nhận', icon: 'fas fa-clock' },
    { status: 'confirmed', title: 'Đã xác nhận', icon: 'fas fa-check' },
    { status: 'processing', title: 'Đang xử lý', icon: 'fas fa-box' },
    { status: 'shipping', title: 'Đang giao', icon: 'fas fa-truck' },
    { status: 'delivered', title: 'Đã giao', icon: 'fas fa-check-double' }
  ];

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

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.loadOrder(id);
    });
  }

  loadOrder(id: string): void {
    this.isLoading = true;
    this.orderService.getOrder(id).subscribe({
      next: (response) => {
        this.order = response.data || response.order || null;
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
      'confirmed': 'Đã xác nhận',
      'processing': 'Đang xử lý',
      'shipping': 'Đang giao hàng',
      'delivered': 'Đã giao hàng',
      'cancelled': 'Đã hủy'
    };
    return statusMap[status] || status;
  }

  getPaymentIcon(method: string): string {
    const iconMap: { [key: string]: string } = {
      'cod': 'fas fa-money-bill-wave',
      'bank': 'fas fa-university',
      'momo': 'fas fa-wallet',
      'card': 'fas fa-credit-card'
    };
    return iconMap[method] || 'fas fa-money-bill';
  }

  getPaymentText(method: string): string {
    const methodMap: { [key: string]: string } = {
      'cod': 'Thanh toán khi nhận hàng',
      'bank': 'Chuyển khoản ngân hàng',
      'momo': 'Ví MoMo',
      'card': 'Thẻ tín dụng/ghi nợ'
    };
    return methodMap[method] || method;
  }

  isStepActive(stepStatus: string): boolean {
    return this.order?.status === stepStatus;
  }

  isStepCompleted(stepStatus: string): boolean {
    if (!this.order) return false;
    const statusOrder = ['pending', 'confirmed', 'processing', 'shipping', 'delivered'];
    const currentIndex = statusOrder.indexOf(this.order.status);
    const stepIndex = statusOrder.indexOf(stepStatus);
    return stepIndex < currentIndex;
  }

  getStepDate(stepStatus: string): Date | null {
    if (!this.order) return null;
    if (this.isStepActive(stepStatus) || this.isStepCompleted(stepStatus)) {
      return this.order.updatedAt || this.order.createdAt;
    }
    return null;
  }

  cancelOrder(): void {
    if (!this.order || !confirm('Bạn có chắc muốn hủy đơn hàng này?')) return;

    this.orderService.cancelOrder(this.order._id).subscribe({
      next: () => {
        if (this.order) {
          this.order.status = 'cancelled';
        }
      }
    });
  }

  reorder(): void {
    // TODO: Implement reorder logic
    alert('Chức năng đặt lại sẽ được cập nhật sau!');
  }
}
