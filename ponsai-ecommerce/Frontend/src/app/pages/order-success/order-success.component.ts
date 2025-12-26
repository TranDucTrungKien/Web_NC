import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-order-success',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="order-success-page">
      <div class="container">
        <div class="success-card">
          <div class="success-icon">
            <i class="fas fa-check-circle"></i>
          </div>
          <h1>Đặt hàng thành công!</h1>
          <p class="success-message">
            Cảm ơn bạn đã đặt hàng. Đơn hàng của bạn đã được tiếp nhận và đang được xử lý.
          </p>
          <div class="order-info" *ngIf="orderId">
            <p>Mã đơn hàng: <strong>#{{ orderId }}</strong></p>
          </div>
          <p class="email-notice">
            <i class="fas fa-envelope"></i>
            Một email xác nhận đã được gửi đến địa chỉ email của bạn.
          </p>
          <div class="action-buttons">
            <a routerLink="/account/orders" class="btn btn-primary">
              <i class="fas fa-box"></i> Xem đơn hàng
            </a>
            <a routerLink="/shop" class="btn btn-outline">
              <i class="fas fa-shopping-bag"></i> Tiếp tục mua sắm
            </a>
          </div>
        </div>

        <div class="info-cards">
          <div class="info-card">
            <i class="fas fa-truck"></i>
            <h3>Giao hàng nhanh chóng</h3>
            <p>Đơn hàng của bạn sẽ được giao trong 3-5 ngày làm việc.</p>
          </div>
          <div class="info-card">
            <i class="fas fa-headset"></i>
            <h3>Hỗ trợ 24/7</h3>
            <p>Liên hệ hotline 1900-xxxx nếu bạn cần hỗ trợ.</p>
          </div>
          <div class="info-card">
            <i class="fas fa-undo"></i>
            <h3>Đổi trả miễn phí</h3>
            <p>Đổi trả trong vòng 30 ngày nếu không hài lòng.</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .order-success-page {
      padding: 60px 0;
      background-color: #F8F8F8;
      min-height: calc(100vh - 200px);

      .container {
        max-width: 800px;
        margin: 0 auto;
        padding: 0 15px;
      }
    }

    .success-card {
      background-color: #FFFFFF;
      border-radius: 12px;
      padding: 50px 40px;
      text-align: center;
      margin-bottom: 30px;
      box-shadow: 0 2px 15px rgba(0,0,0,0.05);

      .success-icon {
        width: 100px;
        height: 100px;
        background-color: rgba(39, 174, 96, 0.1);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 25px;

        i {
          font-size: 50px;
          color: #27AE60;
        }
      }

      h1 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 36px;
        color: #2C3E50;
        margin-bottom: 15px;
      }

      .success-message {
        font-size: 16px;
        color: #666666;
        margin-bottom: 20px;
        line-height: 1.6;
      }

      .order-info {
        background-color: #F8F8F8;
        padding: 15px 25px;
        border-radius: 8px;
        display: inline-block;
        margin-bottom: 20px;

        p {
          font-size: 16px;
          color: #333333;
          margin: 0;

          strong {
            color: #6B8E23;
          }
        }
      }

      .email-notice {
        font-size: 14px;
        color: #999999;
        margin-bottom: 30px;

        i {
          margin-right: 8px;
          color: #6B8E23;
        }
      }
    }

    .action-buttons {
      display: flex;
      gap: 15px;
      justify-content: center;
      flex-wrap: wrap;

      .btn {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 14px 30px;
        font-size: 15px;
        font-weight: 500;
        border-radius: 6px;
        text-decoration: none;
        transition: all 0.3s ease;

        &.btn-primary {
          background-color: #6B8E23;
          color: #FFFFFF;

          &:hover {
            background-color: darken(#6B8E23, 10%);
          }
        }

        &.btn-outline {
          background-color: transparent;
          border: 2px solid #E5E5E5;
          color: #666666;

          &:hover {
            border-color: #6B8E23;
            color: #6B8E23;
          }
        }
      }
    }

    .info-cards {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }

    .info-card {
      background-color: #FFFFFF;
      border-radius: 8px;
      padding: 25px 20px;
      text-align: center;

      i {
        font-size: 32px;
        color: #6B8E23;
        margin-bottom: 15px;
      }

      h3 {
        font-size: 16px;
        color: #2C3E50;
        margin-bottom: 10px;
      }

      p {
        font-size: 14px;
        color: #666666;
        margin: 0;
        line-height: 1.5;
      }
    }

    @media (max-width: 768px) {
      .success-card {
        padding: 40px 25px;

        h1 {
          font-size: 28px;
        }
      }

      .info-cards {
        grid-template-columns: 1fr;
      }

      .action-buttons {
        flex-direction: column;

        .btn {
          width: 100%;
          justify-content: center;
        }
      }
    }
  `]
})
export class OrderSuccessComponent implements OnInit {
  private route = inject(ActivatedRoute);
  orderId = '';

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.orderId = params['orderId'] || '';
    });
  }
}
