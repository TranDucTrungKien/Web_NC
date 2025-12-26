import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Blog, BlogsResponse, BlogResponse } from '../models/blog.model';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private apiUrl = `${environment.apiUrl}/blogs`;

  constructor(private http: HttpClient) {}

  getBlogs(pageOrParams: number | { page?: number; limit?: number; category?: string; search?: string } = 1, limit: number = 10, category?: string, search?: string): Observable<BlogsResponse> {
    let params = new HttpParams();
    
    // Handle both old signature (page: number, limit: number) and new signature (params object)
    if (typeof pageOrParams === 'object') {
      const p = pageOrParams;
      if (p.page) params = params.set('page', p.page.toString());
      if (p.limit) params = params.set('limit', p.limit.toString());
      if (p.category) params = params.set('category', p.category);
      if (p.search) params = params.set('search', p.search);
    } else {
      params = params.set('page', pageOrParams.toString()).set('limit', limit.toString());
      if (category) params = params.set('category', category);
      if (search) params = params.set('search', search);
    }

    return this.http.get<BlogsResponse>(this.apiUrl, { params });
  }

  getBlog(id: string): Observable<BlogResponse> {
    return this.http.get<BlogResponse>(`${this.apiUrl}/${id}`);
  }

  getBlogBySlug(slug: string): Observable<BlogResponse> {
    return this.http.get<BlogResponse>(`${this.apiUrl}/slug/${slug}`);
  }

  getRecentBlogs(limit: number = 5): Observable<{ success: boolean; count: number; data: Blog[] }> {
    return this.http.get<{ success: boolean; count: number; data: Blog[] }>(`${this.apiUrl}/recent?limit=${limit}`);
  }

  getBlogCategories(): Observable<{ success: boolean; data: string[] }> {
    return this.http.get<{ success: boolean; data: string[] }>(`${this.apiUrl}/categories`);
  }

  getBlogTags(): Observable<{ success: boolean; data: string[] }> {
    return this.http.get<{ success: boolean; data: string[] }>(`${this.apiUrl}/tags`);
  }
}
