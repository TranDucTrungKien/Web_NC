import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="not-found-page">
      <div class="container">
        <div class="content">
          <div class="error-code">404</div>
          <div class="illustration">
            <i class="fas fa-seedling"></i>
          </div>
          <h1>Trang không tồn tại</h1>
          <p>Xin lỗi, trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển.</p>
          <div class="actions">
            <a routerLink="/" class="btn btn-primary">
              <i class="fas fa-home"></i> Về trang chủ
            </a>
            <a routerLink="/shop" class="btn btn-outline">
              <i class="fas fa-shopping-bag"></i> Xem sản phẩm
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .not-found-page {
      min-height: calc(100vh - 200px);
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #F8F8F8;
      padding: 60px 15px;

      .container {
        max-width: 600px;
        margin: 0 auto;
      }

      .content {
        text-align: center;
      }

      .error-code {
        font-size: 150px;
        font-weight: 700;
        color: #6B8E23;
        line-height: 1;
        margin-bottom: 20px;
        text-shadow: 3px 3px 0 rgba(107, 142, 35, 0.2);
      }

      .illustration {
        width: 120px;
        height: 120px;
        background-color: rgba(107, 142, 35, 0.1);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 30px;

        i {
          font-size: 60px;
          color: #6B8E23;
        }
      }

      h1 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 36px;
        color: #2C3E50;
        margin-bottom: 15px;
      }

      p {
        font-size: 16px;
        color: #666666;
        margin-bottom: 35px;
        line-height: 1.6;
      }

      .actions {
        display: flex;
        justify-content: center;
        gap: 15px;
      }

      .btn {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 14px 28px;
        font-size: 15px;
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

    @media (max-width: 576px) {
      .not-found-page {
        .error-code {
          font-size: 100px;
        }

        h1 {
          font-size: 28px;
        }

        .actions {
          flex-direction: column;

          .btn {
            width: 100%;
            justify-content: center;
          }
        }
      }
    }
  `]
})
export class NotFoundComponent {}
