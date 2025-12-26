import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, BehaviorSubject } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Cart, CartResponse, AddToCartRequest, CartItem } from '../models/cart.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = `${environment.apiUrl}/cart`;
  private cartSubject = new BehaviorSubject<Cart | null>(null);
  
  cart$ = this.cartSubject.asObservable();
  
  // Local cart for non-authenticated users
  private localCart: CartItem[] = [];
  
  cartItemCount = signal(0);
  cartTotal = signal(0);

  constructor(private http: HttpClient) {
    this.loadLocalCart();
  }

  private loadLocalCart(): void {
    const savedCart = localStorage.getItem('localCart');
    if (savedCart) {
      this.localCart = JSON.parse(savedCart);
      this.updateCartSignals();
    }
  }

  private saveLocalCart(): void {
    localStorage.setItem('localCart', JSON.stringify(this.localCart));
    this.updateCartSignals();
  }

  private updateCartSignals(): void {
    const cart = this.cartSubject.value;
    if (cart) {
      this.cartItemCount.set(cart.totalItems);
      this.cartTotal.set(cart.totalPrice);
    } else {
      const totalItems = this.localCart.reduce((acc, item) => acc + item.quantity, 0);
      const totalPrice = this.localCart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      this.cartItemCount.set(totalItems);
      this.cartTotal.set(totalPrice);
    }
  }

  getCart(): Observable<CartResponse> {
    return this.http.get<CartResponse>(this.apiUrl).pipe(
      tap(response => {
        if (response.success && response.data) {
          this.cartSubject.next(response.data);
          this.updateCartSignals();
        }
      })
    );
  }

  addToCart(productId: string, quantity: number = 1): Observable<CartResponse> {
    return this.http.post<CartResponse>(this.apiUrl, { productId, quantity }).pipe(
      tap(response => {
        if (response.success && response.data) {
          this.cartSubject.next(response.data);
          this.updateCartSignals();
        }
      })
    );
  }

  updateCartItem(itemId: string, quantity: number): Observable<CartResponse> {
    return this.http.put<CartResponse>(`${this.apiUrl}/${itemId}`, { quantity }).pipe(
      tap(response => {
        if (response.success && response.data) {
          this.cartSubject.next(response.data);
          this.updateCartSignals();
        }
      })
    );
  }

  // Alias for updateCartItem to support component calls
  updateQuantity(productId: string, quantity: number): Observable<CartResponse> {
    return this.updateCartItem(productId, quantity);
  }

  removeFromCart(itemId: string): Observable<CartResponse> {
    return this.http.delete<CartResponse>(`${this.apiUrl}/${itemId}`).pipe(
      tap(response => {
        if (response.success && response.data) {
          this.cartSubject.next(response.data);
          this.updateCartSignals();
        }
      })
    );
  }

  clearCart(): Observable<CartResponse> {
    return this.http.delete<CartResponse>(this.apiUrl).pipe(
      tap(response => {
        if (response.success && response.data) {
          this.cartSubject.next(response.data);
          this.updateCartSignals();
        }
      })
    );
  }

  // Local cart methods for non-authenticated users
  addToLocalCart(product: Product, quantity: number = 1): void {
    const existingIndex = this.localCart.findIndex(item => item.product._id === product._id);
    const price = product.salePrice || product.price;

    if (existingIndex > -1) {
      this.localCart[existingIndex].quantity += quantity;
    } else {
      this.localCart.push({
        _id: `local_${Date.now()}`,
        product,
        quantity,
        price
      });
    }
    this.saveLocalCart();
  }

  updateLocalCartItem(itemId: string, quantity: number): void {
    const index = this.localCart.findIndex(item => item._id === itemId);
    if (index > -1) {
      if (quantity <= 0) {
        this.localCart.splice(index, 1);
      } else {
        this.localCart[index].quantity = quantity;
      }
      this.saveLocalCart();
    }
  }

  removeFromLocalCart(itemId: string): void {
    this.localCart = this.localCart.filter(item => item._id !== itemId);
    this.saveLocalCart();
  }

  clearLocalCart(): void {
    this.localCart = [];
    localStorage.removeItem('localCart');
    this.updateCartSignals();
  }

  getLocalCart(): CartItem[] {
    return this.localCart;
  }

  getLocalCartTotal(): number {
    return this.localCart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }

  // Sync local cart with server after login
  syncCartAfterLogin(): Observable<CartResponse> {
    const promises = this.localCart.map(item => 
      this.addToCart(item.product._id, item.quantity).toPromise()
    );
    
    return new Observable(observer => {
      Promise.all(promises).then(() => {
        this.clearLocalCart();
        this.getCart().subscribe(response => {
          observer.next(response);
          observer.complete();
        });
      });
    });
  }
}
