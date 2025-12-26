import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="change-password-page">
      <div class="page-header">
        <h2>Đổi mật khẩu</h2>
        <p>Để bảo mật tài khoản, vui lòng không chia sẻ mật khẩu cho người khác</p>
      </div>

      <form class="password-form" (ngSubmit)="onSubmit()">
        <!-- Current Password -->
        <div class="form-group">
          <label>Mật khẩu hiện tại <span class="required">*</span></label>
          <div class="input-wrapper">
            <input 
              [type]="showCurrentPassword ? 'text' : 'password'" 
              [(ngModel)]="formData.currentPassword" 
              name="currentPassword"
              placeholder="Nhập mật khẩu hiện tại"
              required>
            <button type="button" class="toggle-password" (click)="showCurrentPassword = !showCurrentPassword">
              <i [class]="showCurrentPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
            </button>
          </div>
        </div>

        <!-- New Password -->
        <div class="form-group">
          <label>Mật khẩu mới <span class="required">*</span></label>
          <div class="input-wrapper">
            <input 
              [type]="showNewPassword ? 'text' : 'password'" 
              [(ngModel)]="formData.newPassword" 
              name="newPassword"
              placeholder="Nhập mật khẩu mới"
              (input)="checkPasswordStrength()"
              required
              minlength="8">
            <button type="button" class="toggle-password" (click)="showNewPassword = !showNewPassword">
              <i [class]="showNewPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
            </button>
          </div>
          <!-- Password Strength -->
          <div class="password-strength" *ngIf="formData.newPassword">
            <div class="strength-bar">
              <div class="strength-fill" [style.width.%]="passwordStrength" [ngClass]="passwordStrengthClass"></div>
            </div>
            <span class="strength-text" [ngClass]="passwordStrengthClass">{{ passwordStrengthText }}</span>
          </div>
          <ul class="password-hints">
            <li [class.valid]="hasMinLength"><i [class]="hasMinLength ? 'fas fa-check' : 'fas fa-times'"></i> Ít nhất 8 ký tự</li>
            <li [class.valid]="hasUpperCase"><i [class]="hasUpperCase ? 'fas fa-check' : 'fas fa-times'"></i> Chứa chữ in hoa</li>
            <li [class.valid]="hasLowerCase"><i [class]="hasLowerCase ? 'fas fa-check' : 'fas fa-times'"></i> Chứa chữ thường</li>
            <li [class.valid]="hasNumber"><i [class]="hasNumber ? 'fas fa-check' : 'fas fa-times'"></i> Chứa số</li>
          </ul>
        </div>

        <!-- Confirm Password -->
        <div class="form-group">
          <label>Xác nhận mật khẩu mới <span class="required">*</span></label>
          <div class="input-wrapper">
            <input 
              [type]="showConfirmPassword ? 'text' : 'password'" 
              [(ngModel)]="formData.confirmPassword" 
              name="confirmPassword"
              placeholder="Nhập lại mật khẩu mới"
              required>
            <button type="button" class="toggle-password" (click)="showConfirmPassword = !showConfirmPassword">
              <i [class]="showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
            </button>
          </div>
          <div class="error-message" *ngIf="formData.confirmPassword && formData.newPassword !== formData.confirmPassword">
            <i class="fas fa-exclamation-circle"></i> Mật khẩu xác nhận không khớp
          </div>
        </div>

        <!-- Alert Messages -->
        <div class="alert alert-success" *ngIf="successMessage">
          <i class="fas fa-check-circle"></i>
          {{ successMessage }}
        </div>
        <div class="alert alert-error" *ngIf="errorMessage">
          <i class="fas fa-exclamation-circle"></i>
          {{ errorMessage }}
        </div>

        <!-- Submit Button -->
        <div class="form-actions">
          <button 
            type="submit" 
            class="btn btn-primary" 
            [disabled]="isSubmitting || !isFormValid()">
            <span *ngIf="!isSubmitting">Cập nhật mật khẩu</span>
            <span *ngIf="isSubmitting">
              <i class="fas fa-spinner fa-spin"></i> Đang xử lý...
            </span>
          </button>
        </div>
      </form>

      <!-- Security Tips -->
      <div class="security-tips">
        <h4><i class="fas fa-shield-alt"></i> Mẹo bảo mật</h4>
        <ul>
          <li>Sử dụng mật khẩu mạnh với sự kết hợp của chữ cái, số và ký tự đặc biệt</li>
          <li>Không sử dụng thông tin cá nhân dễ đoán như ngày sinh, số điện thoại</li>
          <li>Thay đổi mật khẩu định kỳ, ít nhất 3 tháng một lần</li>
          <li>Không sử dụng cùng một mật khẩu cho nhiều tài khoản</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .change-password-page {
      max-width: 500px;

      .page-header {
        margin-bottom: 30px;

        h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          color: #2C3E50;
          margin-bottom: 8px;
        }

        p {
          font-size: 14px;
          color: #666666;
        }
      }
    }

    .password-form {
      background-color: #FFFFFF;
      padding: 30px;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05);

      .form-group {
        margin-bottom: 22px;

        label {
          display: block;
          font-size: 14px;
          font-weight: 500;
          color: #2C3E50;
          margin-bottom: 8px;

          .required {
            color: #E74C3C;
          }
        }

        .input-wrapper {
          position: relative;

          input {
            width: 100%;
            padding: 12px 45px 12px 15px;
            border: 1px solid #E5E5E5;
            border-radius: 6px;
            font-size: 14px;
            transition: border-color 0.3s ease;

            &:focus {
              outline: none;
              border-color: #6B8E23;
            }
          }

          .toggle-password {
            position: absolute;
            right: 12px;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            color: #999999;
            cursor: pointer;
            font-size: 16px;

            &:hover {
              color: #6B8E23;
            }
          }
        }
      }

      .password-strength {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 10px;

        .strength-bar {
          flex: 1;
          height: 4px;
          background-color: #E5E5E5;
          border-radius: 2px;
          overflow: hidden;

          .strength-fill {
            height: 100%;
            transition: width 0.3s ease;

            &.weak { background-color: #E74C3C; }
            &.medium { background-color: #F39C12; }
            &.strong { background-color: #27AE60; }
          }
        }

        .strength-text {
          font-size: 12px;
          font-weight: 500;
          min-width: 70px;

          &.weak { color: #E74C3C; }
          &.medium { color: #F39C12; }
          &.strong { color: #27AE60; }
        }
      }

      .password-hints {
        list-style: none;
        padding: 0;
        margin: 12px 0 0;

        li {
          font-size: 12px;
          color: #999999;
          margin-bottom: 5px;
          display: flex;
          align-items: center;
          gap: 8px;

          i {
            font-size: 10px;
            color: #E74C3C;
          }

          &.valid {
            color: #27AE60;

            i {
              color: #27AE60;
            }
          }
        }
      }

      .error-message {
        font-size: 12px;
        color: #E74C3C;
        margin-top: 8px;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .alert {
        padding: 12px 15px;
        border-radius: 6px;
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 20px;

        &.alert-success {
          background-color: #D4EDDA;
          color: #155724;
        }

        &.alert-error {
          background-color: #F8D7DA;
          color: #721C24;
        }
      }

      .form-actions {
        margin-top: 25px;

        .btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px 20px;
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
              opacity: 0.6;
              cursor: not-allowed;
            }
          }
        }
      }
    }

    .security-tips {
      margin-top: 30px;
      padding: 20px;
      background-color: #F8F9FA;
      border-radius: 10px;

      h4 {
        font-size: 15px;
        color: #2C3E50;
        margin-bottom: 15px;
        display: flex;
        align-items: center;
        gap: 10px;

        i {
          color: #6B8E23;
        }
      }

      ul {
        list-style: none;
        padding: 0;
        margin: 0;

        li {
          font-size: 13px;
          color: #666666;
          padding: 8px 0;
          padding-left: 20px;
          position: relative;

          &::before {
            content: '•';
            position: absolute;
            left: 0;
            color: #6B8E23;
          }
        }
      }
    }

    @media (max-width: 576px) {
      .password-form {
        padding: 20px;
      }
    }
  `]
})
export class ChangePasswordComponent {
  private authService = inject(AuthService);

  formData = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  showCurrentPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  passwordStrength = 0;
  passwordStrengthClass = 'weak';
  passwordStrengthText = 'Yếu';

  hasMinLength = false;
  hasUpperCase = false;
  hasLowerCase = false;
  hasNumber = false;

  checkPasswordStrength(): void {
    const password = this.formData.newPassword;
    let strength = 0;

    this.hasMinLength = password.length >= 8;
    this.hasUpperCase = /[A-Z]/.test(password);
    this.hasLowerCase = /[a-z]/.test(password);
    this.hasNumber = /[0-9]/.test(password);

    if (this.hasMinLength) strength += 25;
    if (this.hasUpperCase) strength += 25;
    if (this.hasLowerCase) strength += 25;
    if (this.hasNumber) strength += 25;

    this.passwordStrength = strength;

    if (strength <= 25) {
      this.passwordStrengthClass = 'weak';
      this.passwordStrengthText = 'Yếu';
    } else if (strength <= 50) {
      this.passwordStrengthClass = 'weak';
      this.passwordStrengthText = 'Yếu';
    } else if (strength <= 75) {
      this.passwordStrengthClass = 'medium';
      this.passwordStrengthText = 'Trung bình';
    } else {
      this.passwordStrengthClass = 'strong';
      this.passwordStrengthText = 'Mạnh';
    }
  }

  isFormValid(): boolean {
    return this.formData.currentPassword.length > 0 &&
           this.formData.newPassword.length >= 8 &&
           this.formData.newPassword === this.formData.confirmPassword &&
           this.hasMinLength && this.hasUpperCase && this.hasLowerCase && this.hasNumber;
  }

  onSubmit(): void {
    if (!this.isFormValid()) return;

    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    // Simulate API call
    setTimeout(() => {
      // In real app, call API to change password
      this.isSubmitting = false;
      this.successMessage = 'Mật khẩu đã được cập nhật thành công!';
      this.formData = {
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      };
      this.passwordStrength = 0;
      this.hasMinLength = false;
      this.hasUpperCase = false;
      this.hasLowerCase = false;
      this.hasNumber = false;
    }, 1500);
  }
}
