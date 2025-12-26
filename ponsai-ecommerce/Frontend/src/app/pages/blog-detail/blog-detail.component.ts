import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { BlogService } from '../../core/services/blog.service';
import { Blog } from '../../core/models/blog.model';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="blog-detail-page">
      <div class="container">
        <!-- Breadcrumb -->
        <div class="breadcrumb">
          <a routerLink="/">Trang chủ</a>
          <span>/</span>
          <a routerLink="/blog">Blog</a>
          <span>/</span>
          <span class="current">{{ blog?.title }}</span>
        </div>

        <!-- Loading State -->
        <div class="loading-state" *ngIf="isLoading">
          <div class="loader-spinner"></div>
          <p>Đang tải bài viết...</p>
        </div>

        <!-- Article Content -->
        <article class="article" *ngIf="!isLoading && blog">
          <header class="article-header">
            <div class="category-badge" *ngIf="blog.category">
              {{ blog.category }}
            </div>
            <h1 class="article-title">{{ blog.title }}</h1>
            <div class="article-meta">
              <div class="author">
                <img [src]="blog.author?.avatar || 'assets/images/default-avatar.jpg'" [alt]="blog.author?.name">
                <span>{{ blog.author?.name || 'Admin' }}</span>
              </div>
              <div class="date">
                <i class="far fa-calendar-alt"></i>
                <span>{{ blog.createdAt | date:'dd/MM/yyyy' }}</span>
              </div>
              <div class="read-time">
                <i class="far fa-clock"></i>
                <span>{{ calculateReadTime(blog.content) }} phút đọc</span>
              </div>
            </div>
          </header>

          <div class="featured-image" *ngIf="blog.image">
            <img [src]="blog.image" [alt]="blog.title">
          </div>

          <div class="article-body">
            <div class="content" [innerHTML]="blog.content"></div>

            <div class="article-tags" *ngIf="blog.tags && blog.tags.length > 0">
              <span class="tags-label">Tags:</span>
              <a *ngFor="let tag of blog.tags" class="tag">{{ tag }}</a>
            </div>

            <div class="share-section">
              <span class="share-label">Chia sẻ:</span>
              <div class="share-buttons">
                <a href="#" class="share-btn facebook" (click)="shareOn('facebook', $event)">
                  <i class="fab fa-facebook-f"></i>
                </a>
                <a href="#" class="share-btn twitter" (click)="shareOn('twitter', $event)">
                  <i class="fab fa-twitter"></i>
                </a>
                <a href="#" class="share-btn pinterest" (click)="shareOn('pinterest', $event)">
                  <i class="fab fa-pinterest-p"></i>
                </a>
                <a href="#" class="share-btn linkedin" (click)="shareOn('linkedin', $event)">
                  <i class="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>
          </div>

          <!-- Author Bio -->
          <div class="author-bio" *ngIf="blog.author">
            <div class="author-avatar">
              <img [src]="blog.author?.avatar || 'assets/images/default-avatar.jpg'" [alt]="blog.author?.name">
            </div>
            <div class="author-info">
              <h4>{{ blog.author?.name || 'Admin' }}</h4>
              <p>Chuyên gia về cây Bonsai với hơn 10 năm kinh nghiệm trong việc chăm sóc và tạo dáng các loại cây cảnh nghệ thuật.</p>
              <div class="author-social">
                <a href="#"><i class="fab fa-facebook-f"></i></a>
                <a href="#"><i class="fab fa-instagram"></i></a>
                <a href="#"><i class="fab fa-twitter"></i></a>
              </div>
            </div>
          </div>

          <!-- Navigation -->
          <div class="post-navigation">
            <a class="nav-prev" *ngIf="prevBlog" [routerLink]="['/blog', prevBlog._id]">
              <span class="nav-label"><i class="fas fa-arrow-left"></i> Bài trước</span>
              <span class="nav-title">{{ prevBlog.title }}</span>
            </a>
            <a class="nav-next" *ngIf="nextBlog" [routerLink]="['/blog', nextBlog._id]">
              <span class="nav-label">Bài tiếp <i class="fas fa-arrow-right"></i></span>
              <span class="nav-title">{{ nextBlog.title }}</span>
            </a>
          </div>
        </article>

        <!-- Related Posts -->
        <section class="related-posts" *ngIf="relatedBlogs.length > 0">
          <h3>Bài viết liên quan</h3>
          <div class="related-grid">
            <div class="related-card" *ngFor="let item of relatedBlogs">
              <div class="card-image">
                <a [routerLink]="['/blog', item._id]">
                  <img [src]="item.image" [alt]="item.title">
                </a>
              </div>
              <div class="card-content">
                <span class="card-category">{{ item.category }}</span>
                <h4><a [routerLink]="['/blog', item._id]">{{ item.title }}</a></h4>
                <span class="card-date">{{ item.createdAt | date:'dd/MM/yyyy' }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- Not Found -->
        <div class="not-found" *ngIf="!isLoading && !blog">
          <i class="fas fa-file-alt"></i>
          <h2>Không tìm thấy bài viết</h2>
          <p>Bài viết bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
          <a routerLink="/blog" class="btn btn-primary">Quay lại Blog</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .blog-detail-page {
      padding: 40px 0 80px;

      .container {
        max-width: 900px;
        margin: 0 auto;
        padding: 0 15px;
      }
    }

    .breadcrumb {
      margin-bottom: 25px;
      font-size: 14px;
      color: #666666;

      a {
        color: #666666;
        text-decoration: none;

        &:hover {
          color: #6B8E23;
        }
      }

      span {
        margin: 0 8px;
      }

      .current {
        color: #333333;
        max-width: 250px;
        display: inline-block;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        vertical-align: bottom;
      }
    }

    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 300px;

      .loader-spinner {
        width: 40px;
        height: 40px;
        border: 3px solid #E5E5E5;
        border-top-color: #6B8E23;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }

      p {
        margin-top: 15px;
        color: #666666;
      }
    }

    .article {
      background-color: #FFFFFF;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 5px 25px rgba(0,0,0,0.08);
    }

    .article-header {
      padding: 40px 40px 30px;
      text-align: center;

      .category-badge {
        display: inline-block;
        padding: 6px 16px;
        background-color: #6B8E23;
        color: #FFFFFF;
        font-size: 12px;
        font-weight: 500;
        text-transform: uppercase;
        border-radius: 20px;
        margin-bottom: 20px;
      }

      .article-title {
        font-family: 'Cormorant Garamond', serif;
        font-size: 36px;
        font-weight: 600;
        color: #2C3E50;
        line-height: 1.3;
        margin-bottom: 25px;
      }

      .article-meta {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 25px;
        flex-wrap: wrap;
        font-size: 14px;
        color: #666666;

        .author {
          display: flex;
          align-items: center;
          gap: 10px;

          img {
            width: 35px;
            height: 35px;
            border-radius: 50%;
            object-fit: cover;
          }
        }

        .date, .read-time {
          display: flex;
          align-items: center;
          gap: 6px;

          i {
            color: #6B8E23;
          }
        }
      }
    }

    .featured-image {
      position: relative;
      max-height: 500px;
      overflow: hidden;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .article-body {
      padding: 40px;

      .content {
        font-size: 16px;
        line-height: 1.8;
        color: #444444;

        h2, h3, h4 {
          font-family: 'Cormorant Garamond', serif;
          color: #2C3E50;
          margin: 30px 0 15px;
        }

        h2 { font-size: 28px; }
        h3 { font-size: 24px; }
        h4 { font-size: 20px; }

        p {
          margin-bottom: 20px;
        }

        img {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          margin: 20px 0;
        }

        ul, ol {
          margin: 20px 0;
          padding-left: 30px;

          li {
            margin-bottom: 10px;
          }
        }

        blockquote {
          border-left: 4px solid #6B8E23;
          padding: 15px 25px;
          margin: 25px 0;
          background-color: #F8F9FA;
          font-style: italic;
          color: #555555;
        }

        a {
          color: #6B8E23;

          &:hover {
            text-decoration: underline;
          }
        }
      }

      .article-tags {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
        padding-top: 30px;
        border-top: 1px solid #E5E5E5;
        margin-top: 30px;

        .tags-label {
          font-weight: 500;
          color: #2C3E50;
        }

        .tag {
          padding: 6px 14px;
          background-color: #F5F5F5;
          border-radius: 20px;
          font-size: 13px;
          color: #666666;
          text-decoration: none;
          transition: all 0.3s ease;

          &:hover {
            background-color: #6B8E23;
            color: #FFFFFF;
          }
        }
      }

      .share-section {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-top: 30px;
        padding-top: 20px;

        .share-label {
          font-weight: 500;
          color: #2C3E50;
        }

        .share-buttons {
          display: flex;
          gap: 10px;

          .share-btn {
            width: 38px;
            height: 38px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #FFFFFF;
            transition: all 0.3s ease;

            &.facebook { background-color: #3B5998; }
            &.twitter { background-color: #1DA1F2; }
            &.pinterest { background-color: #BD081C; }
            &.linkedin { background-color: #0077B5; }

            &:hover {
              transform: translateY(-3px);
              box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            }
          }
        }
      }
    }

    .author-bio {
      display: flex;
      gap: 25px;
      padding: 30px 40px;
      background-color: #F8F9FA;
      border-top: 1px solid #E5E5E5;

      .author-avatar {
        flex-shrink: 0;

        img {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          object-fit: cover;
        }
      }

      .author-info {
        h4 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 22px;
          color: #2C3E50;
          margin-bottom: 10px;
        }

        p {
          font-size: 14px;
          color: #666666;
          line-height: 1.6;
          margin-bottom: 15px;
        }

        .author-social {
          display: flex;
          gap: 12px;

          a {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background-color: #6B8E23;
            color: #FFFFFF;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 13px;
            transition: all 0.3s ease;

            &:hover {
              background-color: #2C3E50;
            }
          }
        }
      }
    }

    .post-navigation {
      display: flex;
      border-top: 1px solid #E5E5E5;

      a {
        flex: 1;
        padding: 25px;
        text-decoration: none;
        transition: background-color 0.3s ease;

        &:hover {
          background-color: #F8F9FA;
        }

        &.nav-prev {
          border-right: 1px solid #E5E5E5;
        }

        &.nav-next {
          text-align: right;
        }

        .nav-label {
          display: block;
          font-size: 12px;
          color: #999999;
          text-transform: uppercase;
          margin-bottom: 8px;

          i {
            margin: 0 5px;
          }
        }

        .nav-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 18px;
          color: #2C3E50;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      }
    }

    .related-posts {
      margin-top: 60px;

      h3 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 28px;
        color: #2C3E50;
        margin-bottom: 30px;
        text-align: center;
      }

      .related-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 25px;
      }

      .related-card {
        background-color: #FFFFFF;
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 3px 15px rgba(0,0,0,0.08);
        transition: all 0.3s ease;

        &:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.12);
        }

        .card-image {
          height: 160px;
          overflow: hidden;

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s ease;
          }

          &:hover img {
            transform: scale(1.08);
          }
        }

        .card-content {
          padding: 20px;

          .card-category {
            font-size: 11px;
            font-weight: 600;
            text-transform: uppercase;
            color: #6B8E23;
          }

          h4 {
            margin: 10px 0;
            font-family: 'Cormorant Garamond', serif;
            font-size: 18px;
            line-height: 1.3;

            a {
              color: #2C3E50;
              text-decoration: none;

              &:hover {
                color: #6B8E23;
              }
            }
          }

          .card-date {
            font-size: 12px;
            color: #999999;
          }
        }
      }
    }

    .not-found {
      text-align: center;
      padding: 60px 20px;

      i {
        font-size: 60px;
        color: #E5E5E5;
        margin-bottom: 20px;
      }

      h2 {
        font-size: 24px;
        color: #2C3E50;
        margin-bottom: 10px;
      }

      p {
        color: #666666;
        margin-bottom: 25px;
      }
    }

    .btn {
      display: inline-flex;
      align-items: center;
      padding: 12px 25px;
      font-size: 14px;
      font-weight: 500;
      border-radius: 6px;
      text-decoration: none;
      transition: all 0.3s ease;

      &.btn-primary {
        background-color: #6B8E23;
        color: #FFFFFF;

        &:hover {
          background-color: darken(#6B8E23, 10%);
        }
      }
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    @media (max-width: 768px) {
      .article-header {
        padding: 30px 20px;

        .article-title {
          font-size: 28px;
        }
      }

      .article-body {
        padding: 30px 20px;
      }

      .author-bio {
        flex-direction: column;
        text-align: center;
        padding: 25px 20px;
      }

      .post-navigation {
        flex-direction: column;

        a {
          text-align: center !important;
          border-right: none !important;
          border-bottom: 1px solid #E5E5E5;

          &:last-child {
            border-bottom: none;
          }
        }
      }

      .related-posts .related-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class BlogDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private blogService = inject(BlogService);

  blog: Blog | null = null;
  relatedBlogs: Blog[] = [];
  prevBlog: Blog | null = null;
  nextBlog: Blog | null = null;
  isLoading = true;

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.loadBlog(id);
    });
  }

  loadBlog(id: string): void {
    this.isLoading = true;
    this.blogService.getBlog(id).subscribe({
      next: (response) => {
        this.blog = response.data;
        this.loadRelatedBlogs();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  loadRelatedBlogs(): void {
    if (!this.blog) return;

    this.blogService.getBlogs({ limit: 3, category: this.blog.category }).subscribe({
      next: (response) => {
        const blogs = response.blogs || response.data || [];
        this.relatedBlogs = blogs.filter((b: any) => b._id !== this.blog?._id).slice(0, 3);
      }
    });
  }

  calculateReadTime(content: string): number {
    if (!content) return 1;
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
  }

  shareOn(platform: string, event: Event): void {
    event.preventDefault();
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(this.blog?.title || '');
    let shareUrl = '';

    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
        break;
      case 'pinterest':
        const image = encodeURIComponent(this.blog?.image || '');
        shareUrl = `https://pinterest.com/pin/create/button/?url=${url}&media=${image}&description=${title}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
    }

    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  }
}
