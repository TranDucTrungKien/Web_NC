import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  template: `
    <div class="contact-page">
      <div class="container">
        <!-- Breadcrumb -->
        <div class="breadcrumb">
          <a routerLink="/">Trang chủ</a>
          <span>/</span>
          <span class="current">Liên hệ</span>
        </div>

        <div class="page-header">
          <h1>Liên hệ với chúng tôi</h1>
          <p>Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn</p>
        </div>

        <div class="contact-content">
          <div class="contact-info">
            <h2>Thông tin liên hệ</h2>
            <p class="intro">Hãy liên hệ với chúng tôi nếu bạn có bất kỳ câu hỏi nào về sản phẩm, đơn hàng hoặc cần tư vấn chăm sóc cây.</p>

            <div class="info-list">
              <div class="info-item">
                <div class="icon">
                  <i class="fas fa-map-marker-alt"></i>
                </div>
                <div class="details">
                  <h4>Địa chỉ</h4>
                  <p>123 Đường ABC, Quận 1, TP. Hồ Chí Minh</p>
                </div>
              </div>

              <div class="info-item">
                <div class="icon">
                  <i class="fas fa-phone"></i>
                </div>
                <div class="details">
                  <h4>Điện thoại</h4>
                  <p>1900-xxxx (8:00 - 20:00)</p>
                  <p>0912 345 678</p>
                </div>
              </div>

              <div class="info-item">
                <div class="icon">
                  <i class="fas fa-envelope"></i>
                </div>
                <div class="details">
                  <h4>Email</h4>
                  <p>info&#64;ponsai.vn</p>
                  <p>support&#64;ponsai.vn</p>
                </div>
              </div>

              <div class="info-item">
                <div class="icon">
                  <i class="fas fa-clock"></i>
                </div>
                <div class="details">
                  <h4>Giờ làm việc</h4>
                  <p>Thứ 2 - Thứ 7: 8:00 - 20:00</p>
                  <p>Chủ nhật: 9:00 - 17:00</p>
                </div>
              </div>
            </div>

            <div class="social-links">
              <h4>Theo dõi chúng tôi</h4>
              <div class="social-icons">
                <a href="#" class="social-icon facebook"><i class="fab fa-facebook-f"></i></a>
                <a href="#" class="social-icon instagram"><i class="fab fa-instagram"></i></a>
                <a href="#" class="social-icon youtube"><i class="fab fa-youtube"></i></a>
                <a href="#" class="social-icon tiktok"><i class="fab fa-tiktok"></i></a>
              </div>
            </div>
          </div>

          <div class="contact-form-wrapper">
            <h2>Gửi tin nhắn</h2>
            
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()">
              <div class="success-alert" *ngIf="successMessage">
                <i class="fas fa-check-circle"></i>
                {{ successMessage }}
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="name">Họ và tên <span>*</span></label>
                  <input type="text" id="name" formControlName="name" placeholder="Nhập họ và tên">
                  <span class="error-message" *ngIf="getFieldError('name')">{{ getFieldError('name') }}</span>
                </div>
                <div class="form-group">
                  <label for="email">Email <span>*</span></label>
                  <input type="email" id="email" formControlName="email" placeholder="example@email.com">
                  <span class="error-message" *ngIf="getFieldError('email')">{{ getFieldError('email') }}</span>
                </div>
              </div>

              <div class="form-group">
                <label for="phone">Số điện thoại</label>
                <input type="tel" id="phone" formControlName="phone" placeholder="0912345678">
              </div>

              <div class="form-group">
                <label for="subject">Chủ đề <span>*</span></label>
                <select id="subject" formControlName="subject">
                  <option value="">Chọn chủ đề</option>
                  <option value="product">Hỏi về sản phẩm</option>
                  <option value="order">Hỏi về đơn hàng</option>
                  <option value="care">Tư vấn chăm sóc cây</option>
                  <option value="feedback">Góp ý, phản hồi</option>
                  <option value="other">Khác</option>
                </select>
                <span class="error-message" *ngIf="getFieldError('subject')">{{ getFieldError('subject') }}</span>
              </div>

              <div class="form-group">
                <label for="message">Nội dung <span>*</span></label>
                <textarea id="message" formControlName="message" rows="5" placeholder="Nhập nội dung tin nhắn..."></textarea>
                <span class="error-message" *ngIf="getFieldError('message')">{{ getFieldError('message') }}</span>
              </div>

              <button type="submit" class="btn btn-primary" [disabled]="isLoading">
                <span *ngIf="!isLoading"><i class="fas fa-paper-plane"></i> Gửi tin nhắn</span>
                <span *ngIf="isLoading"><i class="fas fa-spinner fa-spin"></i> Đang gửi...</span>
              </button>
            </form>
          </div>
        </div>

        <!-- Map Section -->
        <div class="map-section">
          <h2>Vị trí cửa hàng</h2>
          <div class="map-wrapper">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4694!2d106.6977!3d10.7769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ2JzM2LjgiTiAxMDbCsDQxJzUxLjciRQ!5e0!3m2!1svi!2svn!4v1234567890"
              width="100%" 
              height="400" 
              style="border:0;" 
              allowfullscreen="" 
              loading="lazy">
            </iframe>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .contact-page {
      padding: 40px 0 60px;

      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 15px;
      }
    }

    .breadcrumb {
      margin-bottom: 20px;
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

    .page-header {
      text-align: center;
      margin-bottom: 50px;

      h1 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 42px;
        color: #2C3E50;
        margin-bottom: 10px;
      }

      p {
        font-size: 16px;
        color: #666666;
      }
    }

    .contact-content {
      display: grid;
      grid-template-columns: 400px 1fr;
      gap: 50px;
      margin-bottom: 60px;
    }

    .contact-info {
      background-color: #2C3E50;
      color: #FFFFFF;
      padding: 40px;
      border-radius: 12px;

      h2 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 28px;
        margin-bottom: 15px;
      }

      .intro {
        font-size: 14px;
        opacity: 0.8;
        line-height: 1.7;
        margin-bottom: 30px;
      }

      .info-list {
        .info-item {
          display: flex;
          gap: 15px;
          margin-bottom: 25px;

          .icon {
            width: 45px;
            height: 45px;
            background-color: rgba(107, 142, 35, 0.2);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;

            i {
              font-size: 18px;
              color: #6B8E23;
            }
          }

          .details {
            h4 {
              font-size: 15px;
              font-weight: 600;
              margin-bottom: 5px;
            }

            p {
              font-size: 14px;
              opacity: 0.85;
              margin: 0;
              line-height: 1.5;
            }
          }
        }
      }

      .social-links {
        margin-top: 30px;
        padding-top: 25px;
        border-top: 1px solid rgba(255,255,255,0.1);

        h4 {
          font-size: 14px;
          margin-bottom: 15px;
        }

        .social-icons {
          display: flex;
          gap: 10px;

          .social-icon {
            width: 40px;
            height: 40px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #FFFFFF;
            transition: transform 0.3s ease;

            &:hover {
              transform: translateY(-3px);
            }

            &.facebook { background-color: #3b5998; }
            &.instagram { background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888); }
            &.youtube { background-color: #ff0000; }
            &.tiktok { background-color: #000000; }
          }
        }
      }
    }

    .contact-form-wrapper {
      background-color: #FFFFFF;
      padding: 40px;
      border-radius: 12px;
      box-shadow: 0 5px 20px rgba(0,0,0,0.05);

      h2 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 28px;
        color: #2C3E50;
        margin-bottom: 30px;
      }
    }

    .success-alert {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 15px 20px;
      background-color: rgba(39, 174, 96, 0.1);
      color: #27AE60;
      border-radius: 8px;
      margin-bottom: 25px;
      font-size: 14px;
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }

    .form-group {
      margin-bottom: 20px;

      label {
        display: block;
        font-size: 14px;
        font-weight: 500;
        color: #333333;
        margin-bottom: 8px;

        span {
          color: #E74C3C;
        }
      }

      input, select, textarea {
        width: 100%;
        padding: 12px 15px;
        border: 1px solid #E5E5E5;
        border-radius: 6px;
        font-size: 14px;
        transition: border-color 0.3s ease;

        &:focus {
          outline: none;
          border-color: #6B8E23;
        }

        &::placeholder {
          color: #999999;
        }
      }

      select {
        appearance: none;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 15px center;
      }

      textarea {
        resize: vertical;
        min-height: 120px;
      }

      .error-message {
        display: block;
        margin-top: 5px;
        font-size: 12px;
        color: #E74C3C;
      }
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 14px 30px;
      font-size: 15px;
      font-weight: 500;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.3s ease;
      border: none;

      &.btn-primary {
        background-color: #6B8E23;
        color: #FFFFFF;

        &:hover:not(:disabled) {
          background-color: darken(#6B8E23, 10%);
        }

        &:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
      }
    }

    .map-section {
      h2 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 28px;
        color: #2C3E50;
        text-align: center;
        margin-bottom: 30px;
      }

      .map-wrapper {
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 5px 20px rgba(0,0,0,0.1);
      }
    }

    @media (max-width: 992px) {
      .contact-content {
        grid-template-columns: 1fr;
        gap: 30px;
      }

      .contact-info {
        order: 2;
      }
    }

    @media (max-width: 576px) {
      .page-header h1 {
        font-size: 32px;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .contact-info, .contact-form-wrapper {
        padding: 25px;
      }
    }
  `]
})
export class ContactComponent {
  private fb = inject(FormBuilder);

  contactForm: FormGroup;
  isLoading = false;
  successMessage = '';

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      Object.keys(this.contactForm.controls).forEach(key => {
        this.contactForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isLoading = true;

    // Simulate API call
    setTimeout(() => {
      this.isLoading = false;
      this.successMessage = 'Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.';
      this.contactForm.reset();
    }, 1500);
  }

  getFieldError(fieldName: string): string {
    const field = this.contactForm.get(fieldName);
    if (field?.touched && field?.errors) {
      if (field.errors['required']) return 'Trường này là bắt buộc';
      if (field.errors['email']) return 'Email không hợp lệ';
      if (field.errors['minlength']) return 'Nội dung quá ngắn';
    }
    return '';
  }
}
