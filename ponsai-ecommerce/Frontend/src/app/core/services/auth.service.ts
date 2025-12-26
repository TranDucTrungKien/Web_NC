import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, BehaviorSubject } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, AuthResponse, LoginCredentials, RegisterData, Address } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  
  currentUser$ = this.currentUserSubject.asObservable();
  isAuthenticated = signal(false);

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    if (token && user) {
      this.currentUserSubject.next(JSON.parse(user));
      this.isAuthenticated.set(true);
    }
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap(response => {
        if (response.success) {
          this.setSession(response);
        }
      })
    );
  }

  register(data: RegisterData): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data).pipe(
      tap(response => {
        if (response.success) {
          this.setSession(response);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
    this.isAuthenticated.set(false);
    this.router.navigate(['/']);
  }

  private setSession(authResult: AuthResponse): void {
    localStorage.setItem('token', authResult.token);
    localStorage.setItem('user', JSON.stringify(authResult.user));
    this.currentUserSubject.next(authResult.user);
    this.isAuthenticated.set(true);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated();
  }

  getMe(): Observable<{ success: boolean; data: User }> {
    return this.http.get<{ success: boolean; data: User }>(`${this.apiUrl}/me`).pipe(
      tap(response => {
        if (response.success) {
          this.currentUserSubject.next(response.data);
          localStorage.setItem('user', JSON.stringify(response.data));
        }
      })
    );
  }

  updateProfile(data: Partial<User>): Observable<{ success: boolean; data: User }> {
    return this.http.put<{ success: boolean; data: User }>(`${this.apiUrl}/updatedetails`, data).pipe(
      tap(response => {
        if (response.success) {
          this.currentUserSubject.next(response.data);
          localStorage.setItem('user', JSON.stringify(response.data));
        }
      })
    );
  }

  updatePassword(currentPassword: string, newPassword: string): Observable<AuthResponse> {
    return this.http.put<AuthResponse>(`${this.apiUrl}/updatepassword`, { currentPassword, newPassword });
  }

  addAddress(address: Address): Observable<{ success: boolean; data: Address[] }> {
    return this.http.post<{ success: boolean; data: Address[] }>(`${this.apiUrl}/address`, address);
  }

  updateAddress(addressId: string, address: Address): Observable<{ success: boolean; data: Address[] }> {
    return this.http.put<{ success: boolean; data: Address[] }>(`${this.apiUrl}/address/${addressId}`, address);
  }

  deleteAddress(addressId: string): Observable<{ success: boolean; data: Address[] }> {
    return this.http.delete<{ success: boolean; data: Address[] }>(`${this.apiUrl}/address/${addressId}`);
  }

  getWishlist(): Observable<{ success: boolean; data: any[] }> {
    return this.http.get<{ success: boolean; data: any[] }>(`${this.apiUrl}/wishlist`);
  }

  addToWishlist(productId: string): Observable<{ success: boolean; data: string[] }> {
    return this.http.post<{ success: boolean; data: string[] }>(`${this.apiUrl}/wishlist/${productId}`, {});
  }

  removeFromWishlist(productId: string): Observable<{ success: boolean; data: string[] }> {
    return this.http.delete<{ success: boolean; data: string[] }>(`${this.apiUrl}/wishlist/${productId}`);
  }
}
