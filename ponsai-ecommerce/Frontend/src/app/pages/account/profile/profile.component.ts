import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="profile-page">
      <h2>Thông tin tài khoản</h2>
      <p class="subtitle">Quản lý thông tin cá nhân của bạn</p>

      <form [formGroup]="profileForm" (ngSubmit)="onSubmit()">
        <div class="success-alert" *ngIf="successMessage">
          <i class="fas fa-check-circle"></i>
          {{ successMessage }}
        </div>

        <div class="error-alert" *ngIf="errorMessage">
          <i class="fas fa-exclamation-circle"></i>
          {{ errorMessage }}
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="firstName">Họ</label>
            <input type="text" id="firstName" formControlName="firstName">
            <span class="error-message" *ngIf="getFieldError('firstName')">{{ getFieldError('firstName') }}</span>
          </div>
          <div class="form-group">
            <label for="lastName">Tên</label>
            <input type="text" id="lastName" formControlName="lastName">
            <span class="error-message" *ngIf="getFieldError('lastName')">{{ getFieldError('lastName') }}</span>
          </div>
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" formControlName="email" readonly>
          <span class="helper-text">Email không thể thay đổi</span>
        </div>

        <div class="form-group">
          <label for="phone">Số điện thoại</label>
          <input type="tel" id="phone" formControlName="phone">
          <span class="error-message" *ngIf="getFieldError('phone')">{{ getFieldError('phone') }}</span>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" [disabled]="isLoading || !profileForm.dirty">
            <span *ngIf="!isLoading">Lưu thay đổi</span>
            <span *ngIf="isLoading"><i class="fas fa-spinner fa-spin"></i> Đang lưu...</span>
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .profile-page {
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

    .success-alert, .error-alert {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 15px;
      border-radius: 6px;
      margin-bottom: 20px;
      font-size: 14px;
    }

    .success-alert {
      background-color: rgba(39, 174, 96, 0.1);
      color: #27AE60;
    }

    .error-alert {
      background-color: rgba(231, 76, 60, 0.1);
      color: #E74C3C;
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
      }

      input {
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

        &[readonly] {
          background-color: #F8F8F8;
          cursor: not-allowed;
        }
      }

      .error-message {
        display: block;
        margin-top: 5px;
        font-size: 12px;
        color: #E74C3C;
      }

      .helper-text {
        display: block;
        margin-top: 5px;
        font-size: 12px;
        color: #999999;
      }
    }

    .form-actions {
      margin-top: 30px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 12px 30px;
      font-size: 14px;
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

    @media (max-width: 576px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProfileComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  profileForm!: FormGroup;
  isLoading = false;
  successMessage = '';
  errorMessage = '';
  user: User | null = null;

  ngOnInit(): void {
    this.user = this.authService.currentUser();
    this.initForm();
  }

  initForm(): void {
    this.profileForm = this.fb.group({
      firstName: [this.user?.firstName || '', [Validators.required]],
      lastName: [this.user?.lastName || '', [Validators.required]],
      email: [this.user?.email || '', [Validators.required, Validators.email]],
      phone: [this.user?.phone || '', [Validators.pattern(/^[0-9]{10,11}$/)]]
    });
  }

  onSubmit(): void {
    if (this.profileForm.invalid) {
      Object.keys(this.profileForm.controls).forEach(key => {
        this.profileForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const data = this.profileForm.value;

    this.authService.updateProfile(data).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'Cập nhật thông tin thành công!';
        this.profileForm.markAsPristine();
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Cập nhật thất bại. Vui lòng thử lại.';
      }
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.profileForm.get(fieldName);
    if (field?.touched && field?.errors) {
      if (field.errors['required']) return 'Trường này là bắt buộc';
      if (field.errors['email']) return 'Email không hợp lệ';
      if (field.errors['pattern']) return 'Số điện thoại không hợp lệ';
    }
    return '';
  }
}
