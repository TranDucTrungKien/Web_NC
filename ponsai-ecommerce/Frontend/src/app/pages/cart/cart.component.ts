import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {
  private cartService = inject(CartService);

  cartItems: CartItem[] = [];
  isLoading = true;
  couponCode = '';
  couponDiscount = 0;
  couponApplied = false;
  couponError = '';

  get subtotal(): number {
    return this.cartItems.reduce((sum, item) => {
      const price = item.product.salePrice || item.product.price;
      return sum + (price * item.quantity);
    }, 0);
  }

  get shipping(): number {
    return this.subtotal >= 100 ? 0 : 10;
  }

  get discount(): number {
    return this.couponDiscount;
  }

  get total(): number {
    return this.subtotal + this.shipping - this.discount;
  }

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.isLoading = true;
    this.cartService.getCart().subscribe({
      next: (cart) => {
        this.cartItems = (cart.items || cart.data?.items) || [];
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  updateQuantity(item: CartItem, change: number): void {
    const newQuantity = item.quantity + change;
    if (newQuantity < 1) return;

    this.cartService.updateQuantity(item.product._id, newQuantity).subscribe({
      next: () => {
        item.quantity = newQuantity;
      }
    });
  }

  setQuantity(item: CartItem, event: Event): void {
    const input = event.target as HTMLInputElement;
    const newQuantity = parseInt(input.value, 10);
    
    if (isNaN(newQuantity) || newQuantity < 1) {
      input.value = item.quantity.toString();
      return;
    }

    this.cartService.updateQuantity(item.product._id, newQuantity).subscribe({
      next: () => {
        item.quantity = newQuantity;
      },
      error: () => {
        input.value = item.quantity.toString();
      }
    });
  }

  removeItem(item: CartItem): void {
    this.cartService.removeFromCart(item.product._id).subscribe({
      next: () => {
        this.cartItems = this.cartItems.filter(i => i.product._id !== item.product._id);
      }
    });
  }

  clearCart(): void {
    if (confirm('Bạn có chắc muốn xóa tất cả sản phẩm trong giỏ hàng?')) {
      this.cartService.clearCart().subscribe({
        next: () => {
          this.cartItems = [];
          this.couponCode = '';
          this.couponDiscount = 0;
          this.couponApplied = false;
        }
      });
    }
  }

  applyCoupon(): void {
    if (!this.couponCode.trim()) {
      this.couponError = 'Vui lòng nhập mã giảm giá';
      return;
    }

    // Simulate coupon validation
    const validCoupons: { [key: string]: number } = {
      'SAVE10': 10,
      'BONSAI20': 20,
      'FIRST15': 15
    };

    const discount = validCoupons[this.couponCode.toUpperCase()];
    if (discount) {
      this.couponDiscount = (this.subtotal * discount) / 100;
      this.couponApplied = true;
      this.couponError = '';
    } else {
      this.couponError = 'Mã giảm giá không hợp lệ';
      this.couponApplied = false;
      this.couponDiscount = 0;
    }
  }

  removeCoupon(): void {
    this.couponCode = '';
    this.couponDiscount = 0;
    this.couponApplied = false;
    this.couponError = '';
  }

  getItemPrice(item: CartItem): number {
    return item.product.salePrice || item.product.price;
  }

  getItemTotal(item: CartItem): number {
    return this.getItemPrice(item) * item.quantity;
  }
}
