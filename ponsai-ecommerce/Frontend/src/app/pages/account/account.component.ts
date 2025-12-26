import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="account-page">
      <div class="container">
        <div class="breadcrumb">
          <a routerLink="/">Trang chủ</a>
          <span>/</span>
          <span class="current">Tài khoản</span>
        </div>

        <div class="account-layout">
          <aside class="account-sidebar">
            <div class="user-info">
              <div class="avatar">
                <img [src]="user?.avatar || 'assets/images/default-avatar.png'" [alt]="user?.firstName">
              </div>
              <div class="user-details">
                <h3>{{ user?.firstName }} {{ user?.lastName }}</h3>
                <p>{{ user?.email }}</p>
              </div>
            </div>

            <nav class="account-nav">
              <a routerLink="/account/profile" routerLinkActive="active">
                <i class="fas fa-user"></i> Thông tin tài khoản
              </a>
              <a routerLink="/account/orders" routerLinkActive="active">
                <i class="fas fa-box"></i> Đơn hàng của tôi
              </a>
              <a routerLink="/account/wishlist" routerLinkActive="active">
                <i class="fas fa-heart"></i> Danh sách yêu thích
              </a>
              <a routerLink="/account/addresses" routerLinkActive="active">
                <i class="fas fa-map-marker-alt"></i> Địa chỉ giao hàng
              </a>
              <a routerLink="/account/change-password" routerLinkActive="active">
                <i class="fas fa-lock"></i> Đổi mật khẩu
              </a>
              <button class="logout-btn" (click)="logout()">
                <i class="fas fa-sign-out-alt"></i> Đăng xuất
              </button>
            </nav>
          </aside>

          <main class="account-content">
            <router-outlet></router-outlet>
          </main>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .account-page {
      padding: 40px 0 60px;
      background-color: #F8F8F8;
      min-height: calc(100vh - 200px);

      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 15px;
      }
    }

    .breadcrumb {
      margin-bottom: 30px;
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

    .account-layout {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 30px;
    }

    .account-sidebar {
      background-color: #FFFFFF;
      border-radius: 8px;
      overflow: hidden;
      height: fit-content;

      .user-info {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 25px 20px;
        background: linear-gradient(135deg, #6B8E23 0%, #556B2F 100%);
        color: #FFFFFF;

        .avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid rgba(255,255,255,0.3);

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        }

        .user-details {
          h3 {
            font-size: 16px;
            font-weight: 600;
            margin-bottom: 3px;
          }

          p {
            font-size: 13px;
            opacity: 0.9;
            margin: 0;
          }
        }
      }

      .account-nav {
        padding: 15px 0;

        a, .logout-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 25px;
          font-size: 14px;
          color: #666666;
          text-decoration: none;
          transition: all 0.3s ease;
          border: none;
          background: none;
          width: 100%;
          cursor: pointer;
          text-align: left;

          i {
            width: 20px;
            text-align: center;
          }

          &:hover, &.active {
            color: #6B8E23;
            background-color: rgba(107, 142, 35, 0.05);
          }

          &.active {
            border-right: 3px solid #6B8E23;
            font-weight: 500;
          }
        }

        .logout-btn {
          color: #E74C3C;
          margin-top: 10px;
          border-top: 1px solid #E5E5E5;
          padding-top: 20px;

          &:hover {
            background-color: rgba(231, 76, 60, 0.05);
          }
        }
      }
    }

    .account-content {
      background-color: #FFFFFF;
      border-radius: 8px;
      padding: 30px;
    }

    @media (max-width: 992px) {
      .account-layout {
        grid-template-columns: 1fr;
      }

      .account-sidebar .account-nav {
        display: flex;
        flex-wrap: wrap;
        padding: 15px;
        gap: 5px;

        a, .logout-btn {
          padding: 10px 15px;
          border-right: none !important;
          border-radius: 6px;

          &.active {
            background-color: rgba(107, 142, 35, 0.1);
          }
        }
      }
    }

    @media (max-width: 576px) {
      .account-sidebar .user-info {
        flex-direction: column;
        text-align: center;
      }

      .account-content {
        padding: 20px 15px;
      }
    }
  `]
})
export class AccountComponent implements OnInit {
  private authService = inject(AuthService);
  user: User | null = null;

  ngOnInit(): void {
    this.user = this.authService.currentUser();
  }

  logout(): void {
    this.authService.logout();
  }
}
