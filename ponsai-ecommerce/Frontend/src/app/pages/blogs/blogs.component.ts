import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlogService } from '../../core/services/blog.service';
import { Blog } from '../../core/models/blog.model';

@Component({
  selector: 'app-blogs',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './blogs.component.html',
  styleUrl: './blogs.component.scss'
})
export class BlogsComponent implements OnInit {
  private blogService = inject(BlogService);

  blogs: Blog[] = [];
  featuredBlogs: Blog[] = [];
  isLoading = true;
  categories = ['Tất cả', 'Chăm sóc cây', 'Kỹ thuật', 'Phong thủy', 'Tin tức'];
  selectedCategory = 'Tất cả';
  currentPage = 1;
  totalPages = 1;

  ngOnInit(): void {
    this.loadBlogs();
  }

  loadBlogs(): void {
    this.isLoading = true;
    this.blogService.getBlogs({ page: this.currentPage, limit: 9 }).subscribe({
      next: (response) => {
        const blogs = response.blogs || response.data || [];
        this.blogs = blogs;
        this.featuredBlogs = blogs.filter((b: Blog) => b.featured).slice(0, 3);
        this.totalPages = response.totalPages || 1;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.currentPage = 1;
    this.loadBlogs();
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadBlogs();
    }
  }
}
