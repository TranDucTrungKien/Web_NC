import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product, ProductsResponse, ProductFilters } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = `${environment.apiUrl}/products`;

  constructor(private http: HttpClient) {}

  getProducts(filters?: ProductFilters): Observable<ProductsResponse> {
    let params = new HttpParams();
    
    if (filters) {
      if (filters.category) params = params.set('category', filters.category);
      if (filters.minPrice) params = params.set('price[gte]', filters.minPrice.toString());
      if (filters.maxPrice) params = params.set('price[lte]', filters.maxPrice.toString());
      if (filters.sort) params = params.set('sort', filters.sort);
      if (filters.search) params = params.set('search', filters.search);
      if (filters.page) params = params.set('page', filters.page.toString());
      if (filters.limit) params = params.set('limit', filters.limit.toString());
    }

    return this.http.get<ProductsResponse>(this.apiUrl, { params });
  }

  getProduct(id: string): Observable<{ success: boolean; data: Product }> {
    return this.http.get<{ success: boolean; data: Product }>(`${this.apiUrl}/${id}`);
  }

  // Alias for getProduct to support legacy code
  getProductById(id: string): Observable<{ success: boolean; data: Product }> {
    return this.getProduct(id);
  }

  getProductBySlug(slug: string): Observable<{ success: boolean; data: Product }> {
    return this.http.get<{ success: boolean; data: Product }>(`${this.apiUrl}/slug/${slug}`);
  }

  getFeaturedProducts(limit: number = 8): Observable<{ success: boolean; count: number; data: Product[] }> {
    return this.http.get<{ success: boolean; count: number; data: Product[] }>(`${this.apiUrl}/featured?limit=${limit}`);
  }

  getSaleProducts(limit: number = 8): Observable<{ success: boolean; count: number; data: Product[] }> {
    return this.http.get<{ success: boolean; count: number; data: Product[] }>(`${this.apiUrl}/sale?limit=${limit}`);
  }

  getHotProducts(limit: number = 8): Observable<{ success: boolean; count: number; data: Product[] }> {
    return this.http.get<{ success: boolean; count: number; data: Product[] }>(`${this.apiUrl}/hot?limit=${limit}`);
  }

  getProductsByCategory(categoryId: string, page: number = 1, limit: number = 12): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(`${this.apiUrl}/category/${categoryId}?page=${page}&limit=${limit}`);
  }

  getRelatedProducts(productId: string, limit: number = 4): Observable<{ success: boolean; count: number; data: Product[] }> {
    return this.http.get<{ success: boolean; count: number; data: Product[] }>(`${this.apiUrl}/${productId}/related?limit=${limit}`);
  }

  addReview(productId: string, rating: number, comment: string): Observable<{ success: boolean; data: Product }> {
    return this.http.post<{ success: boolean; data: Product }>(`${this.apiUrl}/${productId}/reviews`, { rating, comment });
  }

  searchProducts(query: string, page: number = 1, limit: number = 12): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(`${this.apiUrl}?search=${query}&page=${page}&limit=${limit}`);
  }
}
