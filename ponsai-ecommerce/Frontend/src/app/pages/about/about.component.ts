import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="about-page">
      <!-- Hero Section -->
      <section class="about-hero">
        <div class="container">
          <div class="breadcrumb">
            <a routerLink="/">Trang chủ</a>
            <span>/</span>
            <span class="current">Về chúng tôi</span>
          </div>
          <h1>Về Ponsai</h1>
          <p>Nơi nghệ thuật Bonsai gặp gỡ đam mê và sự tận tâm</p>
        </div>
      </section>

      <!-- Story Section -->
      <section class="story-section">
        <div class="container">
          <div class="story-grid">
            <div class="story-image">
              <img src="assets/images/about/story.jpg" alt="Câu chuyện Ponsai">
            </div>
            <div class="story-content">
              <h2>Câu chuyện của chúng tôi</h2>
              <p>
                Ponsai được thành lập từ niềm đam mê với nghệ thuật Bonsai - một nét văn hóa 
                độc đáo mang vẻ đẹp của thiên nhiên vào không gian sống. Chúng tôi bắt đầu 
                từ một vườn cây nhỏ với ước mơ lan tỏa tình yêu cây xanh đến mọi người.
              </p>
              <p>
                Trải qua nhiều năm phát triển, Ponsai đã trở thành điểm đến tin cậy của những 
                người yêu thích Bonsai trên toàn quốc. Chúng tôi tự hào mang đến những sản phẩm 
                chất lượng cùng dịch vụ chăm sóc tận tâm.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Values Section -->
      <section class="values-section">
        <div class="container">
          <h2>Giá trị cốt lõi</h2>
          <div class="values-grid">
            <div class="value-card">
              <div class="icon">
                <i class="fas fa-leaf"></i>
              </div>
              <h3>Chất lượng</h3>
              <p>Mỗi cây Bonsai đều được chăm sóc kỹ lưỡng và kiểm tra chất lượng trước khi đến tay khách hàng.</p>
            </div>
            <div class="value-card">
              <div class="icon">
                <i class="fas fa-heart"></i>
              </div>
              <h3>Tận tâm</h3>
              <p>Đội ngũ của chúng tôi luôn sẵn sàng hỗ trợ và tư vấn để bạn có trải nghiệm tốt nhất.</p>
            </div>
            <div class="value-card">
              <div class="icon">
                <i class="fas fa-seedling"></i>
              </div>
              <h3>Bền vững</h3>
              <p>Cam kết bảo vệ môi trường và phát triển bền vững trong mọi hoạt động kinh doanh.</p>
            </div>
            <div class="value-card">
              <div class="icon">
                <i class="fas fa-users"></i>
              </div>
              <h3>Cộng đồng</h3>
              <p>Xây dựng cộng đồng những người yêu thích Bonsai, chia sẻ kiến thức và đam mê.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="stats-section">
        <div class="container">
          <div class="stats-grid">
            <div class="stat-item">
              <span class="number">10+</span>
              <span class="label">Năm kinh nghiệm</span>
            </div>
            <div class="stat-item">
              <span class="number">50K+</span>
              <span class="label">Khách hàng hài lòng</span>
            </div>
            <div class="stat-item">
              <span class="number">500+</span>
              <span class="label">Loại cây Bonsai</span>
            </div>
            <div class="stat-item">
              <span class="number">63</span>
              <span class="label">Tỉnh thành giao hàng</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Team Section -->
      <section class="team-section">
        <div class="container">
          <h2>Đội ngũ của chúng tôi</h2>
          <p class="section-desc">Những con người tài năng và đam mê đứng sau Ponsai</p>
          <div class="team-grid">
            <div class="team-member">
              <div class="member-image">
                <img src="assets/images/team/member1.jpg" alt="Nguyễn Văn A">
              </div>
              <h4>Nguyễn Văn A</h4>
              <span>Founder & CEO</span>
            </div>
            <div class="team-member">
              <div class="member-image">
                <img src="assets/images/team/member2.jpg" alt="Trần Thị B">
              </div>
              <h4>Trần Thị B</h4>
              <span>Chuyên gia Bonsai</span>
            </div>
            <div class="team-member">
              <div class="member-image">
                <img src="assets/images/team/member3.jpg" alt="Lê Văn C">
              </div>
              <h4>Lê Văn C</h4>
              <span>Quản lý vườn cây</span>
            </div>
            <div class="team-member">
              <div class="member-image">
                <img src="assets/images/team/member4.jpg" alt="Phạm Thị D">
              </div>
              <h4>Phạm Thị D</h4>
              <span>Chăm sóc khách hàng</span>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <div class="container">
          <h2>Sẵn sàng khám phá thế giới Bonsai?</h2>
          <p>Hãy bắt đầu hành trình cùng Ponsai ngay hôm nay</p>
          <div class="cta-buttons">
            <a routerLink="/shop" class="btn btn-primary">Xem sản phẩm</a>
            <a routerLink="/contact" class="btn btn-outline">Liên hệ chúng tôi</a>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .about-page {
      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 15px;
      }
    }

    .breadcrumb {
      margin-bottom: 20px;
      font-size: 14px;
      color: rgba(255,255,255,0.7);

      a {
        color: rgba(255,255,255,0.7);
        text-decoration: none;

        &:hover {
          color: #FFFFFF;
        }
      }

      span {
        margin: 0 8px;
      }

      .current {
        color: #FFFFFF;
      }
    }

    // Hero Section
    .about-hero {
      background: linear-gradient(rgba(44, 62, 80, 0.85), rgba(44, 62, 80, 0.85)),
                  url('/assets/images/about/hero-bg.jpg') center/cover;
      padding: 100px 0;
      text-align: center;
      color: #FFFFFF;

      h1 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 48px;
        margin-bottom: 15px;
      }

      p {
        font-size: 18px;
        opacity: 0.9;
      }
    }

    // Story Section
    .story-section {
      padding: 80px 0;

      .story-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 50px;
        align-items: center;
      }

      .story-image {
        border-radius: 12px;
        overflow: hidden;

        img {
          width: 100%;
          height: auto;
        }
      }

      .story-content {
        h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 36px;
          color: #2C3E50;
          margin-bottom: 20px;
        }

        p {
          font-size: 16px;
          color: #666666;
          line-height: 1.8;
          margin-bottom: 15px;
        }
      }
    }

    // Values Section
    .values-section {
      padding: 80px 0;
      background-color: #F8F8F8;

      h2 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 36px;
        color: #2C3E50;
        text-align: center;
        margin-bottom: 50px;
      }

      .values-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 30px;
      }

      .value-card {
        background-color: #FFFFFF;
        padding: 35px 25px;
        border-radius: 12px;
        text-align: center;
        box-shadow: 0 3px 15px rgba(0,0,0,0.05);

        .icon {
          width: 70px;
          height: 70px;
          background-color: rgba(107, 142, 35, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;

          i {
            font-size: 28px;
            color: #6B8E23;
          }
        }

        h3 {
          font-size: 18px;
          color: #2C3E50;
          margin-bottom: 12px;
        }

        p {
          font-size: 14px;
          color: #666666;
          line-height: 1.6;
        }
      }
    }

    // Stats Section
    .stats-section {
      padding: 60px 0;
      background: linear-gradient(135deg, #6B8E23 0%, #556B2F 100%);

      .stats-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 30px;
        text-align: center;
      }

      .stat-item {
        color: #FFFFFF;

        .number {
          display: block;
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .label {
          font-size: 16px;
          opacity: 0.9;
        }
      }
    }

    // Team Section
    .team-section {
      padding: 80px 0;

      h2 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 36px;
        color: #2C3E50;
        text-align: center;
        margin-bottom: 10px;
      }

      .section-desc {
        text-align: center;
        font-size: 16px;
        color: #666666;
        margin-bottom: 50px;
      }

      .team-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 30px;
      }

      .team-member {
        text-align: center;

        .member-image {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          overflow: hidden;
          margin: 0 auto 20px;
          border: 4px solid #F0F0F0;

          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        }

        h4 {
          font-size: 18px;
          color: #2C3E50;
          margin-bottom: 5px;
        }

        span {
          font-size: 14px;
          color: #6B8E23;
        }
      }
    }

    // CTA Section
    .cta-section {
      padding: 80px 0;
      background-color: #2C3E50;
      text-align: center;

      h2 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 36px;
        color: #FFFFFF;
        margin-bottom: 15px;
      }

      p {
        font-size: 16px;
        color: rgba(255,255,255,0.8);
        margin-bottom: 30px;
      }

      .cta-buttons {
        display: flex;
        justify-content: center;
        gap: 15px;
      }
    }

    .btn {
      display: inline-flex;
      align-items: center;
      padding: 14px 30px;
      font-size: 15px;
      font-weight: 500;
      border-radius: 6px;
      text-decoration: none;
      transition: all 0.3s ease;
      border: none;
      cursor: pointer;

      &.btn-primary {
        background-color: #6B8E23;
        color: #FFFFFF;

        &:hover {
          background-color: darken(#6B8E23, 10%);
        }
      }

      &.btn-outline {
        background-color: transparent;
        border: 2px solid #FFFFFF;
        color: #FFFFFF;

        &:hover {
          background-color: #FFFFFF;
          color: #2C3E50;
        }
      }
    }

    // Responsive
    @media (max-width: 992px) {
      .story-section .story-grid {
        grid-template-columns: 1fr;
      }

      .values-section .values-grid,
      .team-section .team-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .stats-section .stats-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 40px;
      }
    }

    @media (max-width: 576px) {
      .about-hero {
        padding: 60px 0;

        h1 {
          font-size: 32px;
        }
      }

      .values-section .values-grid,
      .stats-section .stats-grid,
      .team-section .team-grid {
        grid-template-columns: 1fr;
      }

      .cta-section .cta-buttons {
        flex-direction: column;
      }
    }
  `]
})
export class AboutComponent {}
