import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

interface Address {
  _id?: string;
  fullName: string;
  phone: string;
  address: string;
  ward: string;
  district: string;
  city: string;
  isDefault: boolean;
}

@Component({
  selector: 'app-addresses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="addresses-page">
      <div class="page-header">
        <h2>Địa chỉ của tôi</h2>
        <button class="btn btn-primary" (click)="openAddModal()">
          <i class="fas fa-plus"></i> Thêm địa chỉ mới
        </button>
      </div>

      <!-- Address List -->
      <div class="address-list" *ngIf="addresses.length > 0">
        <div class="address-card" *ngFor="let addr of addresses" [class.default]="addr.isDefault">
          <div class="address-badge" *ngIf="addr.isDefault">
            <i class="fas fa-star"></i> Mặc định
          </div>
          <div class="address-content">
            <div class="address-header">
              <h4>{{ addr.fullName }}</h4>
              <span class="phone">{{ addr.phone }}</span>
            </div>
            <p class="address-detail">
              {{ addr.address }}, {{ addr.ward }}, {{ addr.district }}, {{ addr.city }}
            </p>
          </div>
          <div class="address-actions">
            <button class="btn-link" (click)="editAddress(addr)">Sửa</button>
            <button class="btn-link" *ngIf="!addr.isDefault" (click)="setDefault(addr)">
              Đặt làm mặc định
            </button>
            <button class="btn-link danger" *ngIf="!addr.isDefault" (click)="deleteAddress(addr)">
              Xóa
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div class="empty-state" *ngIf="addresses.length === 0">
        <i class="fas fa-map-marker-alt"></i>
        <h3>Chưa có địa chỉ nào</h3>
        <p>Thêm địa chỉ giao hàng để đặt hàng nhanh hơn.</p>
        <button class="btn btn-primary" (click)="openAddModal()">
          <i class="fas fa-plus"></i> Thêm địa chỉ
        </button>
      </div>

      <!-- Modal -->
      <div class="modal-overlay" *ngIf="showModal" (click)="closeModal()">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>{{ isEditing ? 'Cập nhật địa chỉ' : 'Thêm địa chỉ mới' }}</h3>
            <button class="close-btn" (click)="closeModal()">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div class="modal-body">
            <form (ngSubmit)="saveAddress()">
              <div class="form-row">
                <div class="form-group">
                  <label>Họ và tên <span class="required">*</span></label>
                  <input type="text" [(ngModel)]="currentAddress.fullName" name="fullName" required>
                </div>
                <div class="form-group">
                  <label>Số điện thoại <span class="required">*</span></label>
                  <input type="tel" [(ngModel)]="currentAddress.phone" name="phone" required>
                </div>
              </div>
              <div class="form-group">
                <label>Địa chỉ cụ thể <span class="required">*</span></label>
                <input type="text" [(ngModel)]="currentAddress.address" name="address" 
                       placeholder="Số nhà, tên đường" required>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>Tỉnh/Thành phố <span class="required">*</span></label>
                  <select [(ngModel)]="currentAddress.city" name="city" required 
                          (change)="onCityChange()">
                    <option value="">Chọn Tỉnh/Thành phố</option>
                    <option *ngFor="let city of cities" [value]="city">{{ city }}</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Quận/Huyện <span class="required">*</span></label>
                  <select [(ngModel)]="currentAddress.district" name="district" required
                          (change)="onDistrictChange()">
                    <option value="">Chọn Quận/Huyện</option>
                    <option *ngFor="let district of districts" [value]="district">{{ district }}</option>
                  </select>
                </div>
              </div>
              <div class="form-group">
                <label>Phường/Xã <span class="required">*</span></label>
                <select [(ngModel)]="currentAddress.ward" name="ward" required>
                  <option value="">Chọn Phường/Xã</option>
                  <option *ngFor="let ward of wards" [value]="ward">{{ ward }}</option>
                </select>
              </div>
              <div class="form-group checkbox-group">
                <label class="checkbox-label">
                  <input type="checkbox" [(ngModel)]="currentAddress.isDefault" name="isDefault">
                  <span class="checkmark"></span>
                  Đặt làm địa chỉ mặc định
                </label>
              </div>
              <div class="modal-actions">
                <button type="button" class="btn btn-outline" (click)="closeModal()">Hủy</button>
                <button type="submit" class="btn btn-primary">
                  {{ isEditing ? 'Cập nhật' : 'Thêm địa chỉ' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .addresses-page {
      .page-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 25px;

        h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          color: #2C3E50;
        }
      }
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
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
        border: 1px solid #E5E5E5;
        color: #666666;

        &:hover {
          border-color: #6B8E23;
          color: #6B8E23;
        }
      }
    }

    .address-list {
      display: grid;
      gap: 15px;
    }

    .address-card {
      background-color: #FFFFFF;
      border: 1px solid #E5E5E5;
      border-radius: 10px;
      padding: 20px;
      position: relative;
      transition: all 0.3s ease;

      &:hover {
        border-color: #6B8E23;
      }

      &.default {
        border-color: #6B8E23;
        background-color: #F9FBF5;
      }

      .address-badge {
        position: absolute;
        top: -1px;
        right: 20px;
        background-color: #6B8E23;
        color: #FFFFFF;
        padding: 4px 12px;
        font-size: 11px;
        font-weight: 500;
        border-radius: 0 0 6px 6px;

        i {
          margin-right: 4px;
          font-size: 10px;
        }
      }

      .address-content {
        .address-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 10px;

          h4 {
            font-size: 16px;
            color: #2C3E50;
          }

          .phone {
            font-size: 14px;
            color: #666666;
            padding-left: 15px;
            border-left: 1px solid #E5E5E5;
          }
        }

        .address-detail {
          font-size: 14px;
          color: #666666;
          line-height: 1.5;
        }
      }

      .address-actions {
        display: flex;
        gap: 15px;
        margin-top: 15px;
        padding-top: 15px;
        border-top: 1px solid #F0F0F0;

        .btn-link {
          background: none;
          border: none;
          color: #6B8E23;
          font-size: 13px;
          cursor: pointer;
          padding: 0;

          &:hover {
            text-decoration: underline;
          }

          &.danger {
            color: #E74C3C;
          }
        }
      }
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      background-color: #F8F9FA;
      border-radius: 10px;

      i {
        font-size: 50px;
        color: #E5E5E5;
        margin-bottom: 20px;
      }

      h3 {
        font-size: 18px;
        color: #2C3E50;
        margin-bottom: 8px;
      }

      p {
        color: #666666;
        margin-bottom: 20px;
      }
    }

    .modal-overlay {
      position: fixed;
      inset: 0;
      background-color: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 20px;
    }

    .modal-content {
      background-color: #FFFFFF;
      border-radius: 12px;
      width: 100%;
      max-width: 550px;
      max-height: 90vh;
      overflow-y: auto;
      animation: slideUp 0.3s ease;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 25px;
      border-bottom: 1px solid #E5E5E5;

      h3 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 22px;
        color: #2C3E50;
      }

      .close-btn {
        background: none;
        border: none;
        font-size: 20px;
        color: #999999;
        cursor: pointer;

        &:hover {
          color: #666666;
        }
      }
    }

    .modal-body {
      padding: 25px;

      .form-row {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
      }

      .form-group {
        margin-bottom: 18px;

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

        input, select {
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
        }

        select {
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 15px center;
          cursor: pointer;
        }

        &.checkbox-group {
          .checkbox-label {
            display: flex;
            align-items: center;
            gap: 10px;
            cursor: pointer;
            font-size: 14px;
            color: #666666;

            input[type="checkbox"] {
              width: 18px;
              height: 18px;
              accent-color: #6B8E23;
            }
          }
        }
      }

      .modal-actions {
        display: flex;
        justify-content: flex-end;
        gap: 12px;
        margin-top: 25px;
        padding-top: 20px;
        border-top: 1px solid #E5E5E5;
      }
    }

    @media (max-width: 576px) {
      .addresses-page .page-header {
        flex-direction: column;
        gap: 15px;
        align-items: flex-start;
      }

      .address-card .address-content .address-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;

        .phone {
          padding-left: 0;
          border-left: none;
        }
      }

      .modal-body .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AddressesComponent implements OnInit {
  private authService = inject(AuthService);

  addresses: Address[] = [];
  showModal = false;
  isEditing = false;
  currentAddress: Address = this.getEmptyAddress();

  cities = ['Hà Nội', 'Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ', 'Bình Dương', 'Đồng Nai'];
  districts: string[] = [];
  wards: string[] = [];

  districtData: { [key: string]: string[] } = {
    'Hà Nội': ['Ba Đình', 'Hoàn Kiếm', 'Hai Bà Trưng', 'Đống Đa', 'Cầu Giấy', 'Thanh Xuân', 'Hoàng Mai', 'Long Biên'],
    'Hồ Chí Minh': ['Quận 1', 'Quận 2', 'Quận 3', 'Quận 4', 'Quận 5', 'Quận 7', 'Quận 10', 'Bình Thạnh', 'Gò Vấp', 'Phú Nhuận'],
    'Đà Nẵng': ['Hải Châu', 'Thanh Khê', 'Sơn Trà', 'Ngũ Hành Sơn', 'Liên Chiểu', 'Cẩm Lệ'],
    'Hải Phòng': ['Hồng Bàng', 'Lê Chân', 'Ngô Quyền', 'Kiến An', 'Hải An', 'Đồ Sơn'],
    'Cần Thơ': ['Ninh Kiều', 'Cái Răng', 'Bình Thuỷ', 'Ô Môn', 'Thốt Nốt'],
    'Bình Dương': ['Thủ Dầu Một', 'Dĩ An', 'Thuận An', 'Tân Uyên', 'Bến Cát'],
    'Đồng Nai': ['Biên Hòa', 'Long Khánh', 'Long Thành', 'Nhơn Trạch', 'Trảng Bom']
  };

  wardData: { [key: string]: string[] } = {
    'Ba Đình': ['Phường Cống Vị', 'Phường Điện Biên', 'Phường Đội Cấn', 'Phường Giảng Võ', 'Phường Kim Mã'],
    'Hoàn Kiếm': ['Phường Chương Dương', 'Phường Cửa Đông', 'Phường Cửa Nam', 'Phường Đồng Xuân', 'Phường Hàng Bạc'],
    'Quận 1': ['Phường Bến Nghé', 'Phường Bến Thành', 'Phường Cầu Kho', 'Phường Cầu Ông Lãnh', 'Phường Cô Giang'],
    'Quận 3': ['Phường 1', 'Phường 2', 'Phường 3', 'Phường 4', 'Phường 5'],
    'Bình Thạnh': ['Phường 1', 'Phường 2', 'Phường 3', 'Phường 5', 'Phường 6', 'Phường 7']
  };

  ngOnInit(): void {
    this.loadAddresses();
  }

  loadAddresses(): void {
    // Mock data - in real app, fetch from API
    this.addresses = [
      {
        _id: '1',
        fullName: 'Nguyễn Văn A',
        phone: '0901234567',
        address: '123 Đường Lê Lợi',
        ward: 'Phường Bến Nghé',
        district: 'Quận 1',
        city: 'Hồ Chí Minh',
        isDefault: true
      },
      {
        _id: '2',
        fullName: 'Nguyễn Văn A',
        phone: '0901234567',
        address: '456 Đường Nguyễn Huệ',
        ward: 'Phường Bến Thành',
        district: 'Quận 1',
        city: 'Hồ Chí Minh',
        isDefault: false
      }
    ];
  }

  getEmptyAddress(): Address {
    return {
      fullName: '',
      phone: '',
      address: '',
      ward: '',
      district: '',
      city: '',
      isDefault: false
    };
  }

  openAddModal(): void {
    this.isEditing = false;
    this.currentAddress = this.getEmptyAddress();
    this.districts = [];
    this.wards = [];
    this.showModal = true;
  }

  editAddress(addr: Address): void {
    this.isEditing = true;
    this.currentAddress = { ...addr };
    this.onCityChange();
    this.onDistrictChange();
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  onCityChange(): void {
    this.districts = this.districtData[this.currentAddress.city] || [];
    if (!this.isEditing) {
      this.currentAddress.district = '';
      this.currentAddress.ward = '';
      this.wards = [];
    }
  }

  onDistrictChange(): void {
    this.wards = this.wardData[this.currentAddress.district] || ['Phường 1', 'Phường 2', 'Phường 3', 'Phường 4', 'Phường 5'];
    if (!this.isEditing) {
      this.currentAddress.ward = '';
    }
  }

  saveAddress(): void {
    if (this.isEditing) {
      const index = this.addresses.findIndex(a => a._id === this.currentAddress._id);
      if (index !== -1) {
        if (this.currentAddress.isDefault) {
          this.addresses.forEach(a => a.isDefault = false);
        }
        this.addresses[index] = { ...this.currentAddress };
      }
    } else {
      if (this.currentAddress.isDefault) {
        this.addresses.forEach(a => a.isDefault = false);
      }
      const newAddress = {
        ...this.currentAddress,
        _id: Date.now().toString()
      };
      this.addresses.push(newAddress);
    }
    this.closeModal();
  }

  setDefault(addr: Address): void {
    this.addresses.forEach(a => a.isDefault = false);
    addr.isDefault = true;
  }

  deleteAddress(addr: Address): void {
    if (confirm('Bạn có chắc muốn xóa địa chỉ này?')) {
      this.addresses = this.addresses.filter(a => a._id !== addr._id);
    }
  }
}
