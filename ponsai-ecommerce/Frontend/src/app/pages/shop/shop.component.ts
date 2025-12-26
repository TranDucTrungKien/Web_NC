import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { CategoryService } from '../../core/services/category.service';
import { BlogService } from '../../core/services/blog.service';
import { Product, ProductFilters } from '../../core/models/product.model';
import { Category } from '../../core/models/category.model';
import { Blog } from '../../core/models/blog.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ProductCardComponent],
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.scss']
})
export class ShopComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];
  recentBlogs: Blog[] = [];
  blogCategories: string[] = [];
  blogTags: string[] = [];
  
  // Pagination
  currentPage = 1;
  totalPages = 1;
  total = 0;
  limit = 9;
  
  // Filters
  searchQuery = '';
  selectedCategory = '';
  sortBy = '-createdAt';
  
  // UI State
  isLoading = false;
  showFilters = false;

  sortOptions = [
    { value: '-createdAt', label: 'Default sorting' },
    { value: 'price', label: 'Price: Low to High' },
    { value: '-price', label: 'Price: High to Low' },
    { value: 'name', label: 'Name: A to Z' },
    { value: '-name', label: 'Name: Z to A' },
    { value: '-ratings.average', label: 'Best Rated' }
  ];

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private blogService: BlogService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.searchQuery = params['search'] || '';
      this.selectedCategory = params['category'] || '';
      this.loadProducts();
    });
    
    this.loadCategories();
    this.loadBlogSidebar();
  }

  loadProducts(): void {
    this.isLoading = true;
    
    const filters: ProductFilters = {
      page: this.currentPage,
      limit: this.limit,
      sort: this.sortBy
    };

    if (this.searchQuery) {
      filters.search = this.searchQuery;
    }

    if (this.selectedCategory) {
      filters.category = this.selectedCategory;
    }

    this.productService.getProducts(filters).subscribe({
      next: (response) => {
        if (response.success) {
          this.products = response.products || response.data || [];
          this.totalPages = response.totalPages || 1;
          this.total = response.total || 0;
        }
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe(response => {
      if (response.success) {
        this.categories = response.data;
      }
    });
  }

  loadBlogSidebar(): void {
    this.blogService.getRecentBlogs(5).subscribe(response => {
      if (response.success) {
        this.recentBlogs = response.data;
      }
    });

    this.blogService.getBlogCategories().subscribe(response => {
      if (response.success) {
        this.blogCategories = response.data;
      }
    });

    this.blogService.getBlogTags().subscribe(response => {
      if (response.success) {
        this.blogTags = response.data;
      }
    });
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadProducts();
  }

  onCategoryChange(categoryId: string): void {
    this.selectedCategory = categoryId;
    this.currentPage = 1;
    this.loadProducts();
  }

  onSortChange(): void {
    this.currentPage = 1;
    this.loadProducts();
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadProducts();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  get paginationArray(): number[] {
    const pages: number[] = [];
    const maxVisible = 5;
    let start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(this.totalPages, start + maxVisible - 1);
    
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }

  toggleFilters(): void {
    this.showFilters = !this.showFilters;
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = '';
    this.sortBy = '-createdAt';
    this.currentPage = 1;
    this.loadProducts();
  }
}
