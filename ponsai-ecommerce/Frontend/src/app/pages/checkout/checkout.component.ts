import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { AuthService } from '../../core/services/auth.service';
import { CartItem } from '../../core/models/cart.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent implements OnInit {
  private fb = inject(FormBuilder);
  private cartService = inject(CartService);
  private orderService = inject(OrderService);
  private authService = inject(AuthService);
  private router = inject(Router);

  checkoutForm!: FormGroup;
  cartItems: CartItem[] = [];
  isLoading = true;
  isSubmitting = false;
  paymentMethod = 'cod';
  errorMessage = '';

  get subtotal(): number {
    return this.cartItems.reduce((sum, item) => {
      const price = item.product.salePrice || item.product.price;
      return sum + (price * item.quantity);
    }, 0);
  }

  get shipping(): number {
    return this.subtotal >= 100 ? 0 : 10;
  }

  get total(): number {
    return this.subtotal + this.shipping;
  }

  get isLoggedIn(): boolean {
    return this.authService.isAuthenticated();
  }

  ngOnInit(): void {
    this.initForm();
    this.loadCart();
    this.loadUserInfo();
  }

  initForm(): void {
    this.checkoutForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10,11}$/)]],
      address: ['', [Validators.required]],
      city: ['', [Validators.required]],
      district: ['', [Validators.required]],
      ward: ['', [Validators.required]],
      notes: ['']
    });
  }

  loadCart(): void {
    this.isLoading = true;
    this.cartService.getCart().subscribe({
      next: (cart) => {
        this.cartItems = (cart.items || cart.data?.items) || [];
        this.isLoading = false;
        
        if (this.cartItems.length === 0) {
          this.router.navigate(['/cart']);
        }
      },
      error: () => {
        this.isLoading = false;
        this.router.navigate(['/cart']);
      }
    });
  }

  loadUserInfo(): void {
    if (this.isLoggedIn) {
      const user = this.authService.currentUser();
      if (user) {
        const defaultAddress = user.addresses && user.addresses.length > 0 ? user.addresses[0] : null;
        this.checkoutForm.patchValue({
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          email: user.email || '',
          phone: user.phone || '',
          address: defaultAddress?.street || '',
          city: defaultAddress?.city || '',
          district: defaultAddress?.state || '',
          ward: defaultAddress?.zipCode || ''
        });
      }
    }
  }

  selectPaymentMethod(method: string): void {
    this.paymentMethod = method;
  }

  onSubmit(): void {
    if (this.checkoutForm.invalid) {
      Object.keys(this.checkoutForm.controls).forEach(key => {
        this.checkoutForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const formData = this.checkoutForm.value;
    const orderData = {
      shippingAddress: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        district: formData.district,
        ward: formData.ward
      },
      items: this.cartItems.map(item => ({
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.salePrice || item.product.price
      })),
      paymentMethod: this.paymentMethod,
      totalAmount: this.total,
      notes: formData.notes
    };

    this.orderService.createOrder(orderData).subscribe({
      next: (response) => {
        this.cartService.clearCart().subscribe();
        const orderId = response.order?._id || response.data?._id;
        this.router.navigate(['/order-success'], { 
          queryParams: { orderId }
        });
      },
      error: (error) => {
        this.isSubmitting = false;
        this.errorMessage = error.error?.message || 'Đã xảy ra lỗi. Vui lòng thử lại sau.';
      }
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.checkoutForm.get(fieldName);
    if (field?.touched && field?.errors) {
      if (field.errors['required']) return 'Trường này là bắt buộc';
      if (field.errors['email']) return 'Email không hợp lệ';
      if (field.errors['pattern']) return 'Số điện thoại không hợp lệ';
    }
    return '';
  }
}
