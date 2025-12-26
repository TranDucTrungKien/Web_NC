import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface FaqItem {
  question: string;
  answer: string;
  isOpen: boolean;
}

interface FaqCategory {
  title: string;
  icon: string;
  items: FaqItem[];
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="faq-page">
      <div class="container">
        <!-- Breadcrumb -->
        <div class="breadcrumb">
          <a routerLink="/">Trang chủ</a>
          <span>/</span>
          <span class="current">Câu hỏi thường gặp</span>
        </div>

        <div class="page-header">
          <h1>Câu hỏi thường gặp</h1>
          <p>Tìm câu trả lời cho những thắc mắc phổ biến về sản phẩm và dịch vụ của chúng tôi</p>
        </div>

        <!-- Search -->
        <div class="search-box">
          <i class="fas fa-search"></i>
          <input type="text" placeholder="Tìm kiếm câu hỏi..." [(ngModel)]="searchQuery" (input)="filterFaqs()">
        </div>

        <!-- FAQ Categories -->
        <div class="faq-categories">
          <div class="category-card" *ngFor="let category of faqCategories">
            <div class="category-header">
              <i [class]="category.icon"></i>
              <h2>{{ category.title }}</h2>
            </div>
            <div class="faq-list">
              <div class="faq-item" *ngFor="let faq of category.items" [class.hidden]="faq.isHidden">
                <button class="faq-question" (click)="toggleFaq(faq)" [class.active]="faq.isOpen">
                  <span>{{ faq.question }}</span>
                  <i [class]="faq.isOpen ? 'fas fa-minus' : 'fas fa-plus'"></i>
                </button>
                <div class="faq-answer" [class.open]="faq.isOpen">
                  <p>{{ faq.answer }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Section -->
        <div class="contact-section">
          <div class="contact-content">
            <h2>Vẫn chưa tìm được câu trả lời?</h2>
            <p>Đội ngũ hỗ trợ của chúng tôi luôn sẵn sàng giúp đỡ bạn</p>
            <div class="contact-buttons">
              <a routerLink="/contact" class="btn btn-primary">
                <i class="fas fa-envelope"></i> Gửi tin nhắn
              </a>
              <a href="tel:1900xxxx" class="btn btn-outline">
                <i class="fas fa-phone"></i> Gọi 1900-xxxx
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .faq-page {
      padding: 40px 0 60px;

      .container {
        max-width: 900px;
        margin: 0 auto;
        padding: 0 15px;
      }
    }

    .breadcrumb {
      margin-bottom: 20px;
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
      }
    }

    .page-header {
      text-align: center;
      margin-bottom: 40px;

      h1 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 42px;
        color: #2C3E50;
        margin-bottom: 10px;
      }

      p {
        font-size: 16px;
        color: #666666;
      }
    }

    .search-box {
      position: relative;
      max-width: 500px;
      margin: 0 auto 50px;

      i {
        position: absolute;
        left: 20px;
        top: 50%;
        transform: translateY(-50%);
        color: #999999;
      }

      input {
        width: 100%;
        padding: 15px 20px 15px 50px;
        border: 2px solid #E5E5E5;
        border-radius: 30px;
        font-size: 15px;
        transition: border-color 0.3s ease;

        &:focus {
          outline: none;
          border-color: #6B8E23;
        }

        &::placeholder {
          color: #999999;
        }
      }
    }

    .category-card {
      background-color: #FFFFFF;
      border-radius: 12px;
      box-shadow: 0 3px 15px rgba(0,0,0,0.05);
      margin-bottom: 30px;
      overflow: hidden;

      .category-header {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 20px 25px;
        background-color: #F8F8F8;
        border-bottom: 1px solid #E5E5E5;

        i {
          width: 45px;
          height: 45px;
          background-color: rgba(107, 142, 35, 0.1);
          color: #6B8E23;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }

        h2 {
          font-size: 20px;
          color: #2C3E50;
          margin: 0;
        }
      }
    }

    .faq-list {
      padding: 10px 0;
    }

    .faq-item {
      border-bottom: 1px solid #F0F0F0;

      &:last-child {
        border-bottom: none;
      }

      &.hidden {
        display: none;
      }
    }

    .faq-question {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 18px 25px;
      background: none;
      border: none;
      cursor: pointer;
      text-align: left;
      transition: all 0.3s ease;

      span {
        font-size: 15px;
        color: #333333;
        font-weight: 500;
        padding-right: 20px;
      }

      i {
        width: 24px;
        height: 24px;
        background-color: #F0F0F0;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        color: #666666;
        flex-shrink: 0;
        transition: all 0.3s ease;
      }

      &:hover, &.active {
        span {
          color: #6B8E23;
        }

        i {
          background-color: #6B8E23;
          color: #FFFFFF;
        }
      }
    }

    .faq-answer {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.3s ease, padding 0.3s ease;

      p {
        padding: 0 25px 20px;
        font-size: 14px;
        color: #666666;
        line-height: 1.8;
        margin: 0;
      }

      &.open {
        max-height: 500px;
      }
    }

    .contact-section {
      background: linear-gradient(135deg, #6B8E23 0%, #556B2F 100%);
      border-radius: 12px;
      padding: 50px;
      text-align: center;
      color: #FFFFFF;
      margin-top: 50px;

      h2 {
        font-family: 'Cormorant Garamond', serif;
        font-size: 28px;
        margin-bottom: 10px;
      }

      p {
        font-size: 16px;
        opacity: 0.9;
        margin-bottom: 25px;
      }

      .contact-buttons {
        display: flex;
        justify-content: center;
        gap: 15px;
      }
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 14px 28px;
      font-size: 15px;
      font-weight: 500;
      border-radius: 6px;
      text-decoration: none;
      transition: all 0.3s ease;
      border: none;
      cursor: pointer;

      &.btn-primary {
        background-color: #FFFFFF;
        color: #6B8E23;

        &:hover {
          background-color: #F0F0F0;
        }
      }

      &.btn-outline {
        background-color: transparent;
        border: 2px solid #FFFFFF;
        color: #FFFFFF;

        &:hover {
          background-color: rgba(255,255,255,0.1);
        }
      }
    }

    @media (max-width: 576px) {
      .page-header h1 {
        font-size: 32px;
      }

      .contact-section {
        padding: 30px 20px;

        .contact-buttons {
          flex-direction: column;
        }
      }

      .faq-question span {
        font-size: 14px;
      }
    }
  `]
})
export class FaqComponent {
  searchQuery = '';
  
  faqCategories: (FaqCategory & { items: (FaqItem & { isHidden?: boolean })[] })[] = [
    {
      title: 'Đặt hàng & Thanh toán',
      icon: 'fas fa-shopping-cart',
      items: [
        {
          question: 'Làm thế nào để đặt hàng trên Ponsai?',
          answer: 'Bạn có thể đặt hàng bằng cách chọn sản phẩm, thêm vào giỏ hàng và tiến hành thanh toán. Bạn có thể đặt hàng mà không cần đăng ký tài khoản, hoặc đăng nhập để theo dõi đơn hàng dễ dàng hơn.',
          isOpen: false
        },
        {
          question: 'Ponsai chấp nhận những hình thức thanh toán nào?',
          answer: 'Chúng tôi chấp nhận thanh toán qua: Thanh toán khi nhận hàng (COD), Chuyển khoản ngân hàng, Ví điện tử MoMo, Thẻ tín dụng/ghi nợ (Visa, Mastercard, JCB).',
          isOpen: false
        },
        {
          question: 'Tôi có thể hủy đơn hàng được không?',
          answer: 'Bạn có thể hủy đơn hàng khi đơn hàng còn ở trạng thái "Chờ xác nhận". Sau khi đơn hàng được xác nhận, vui lòng liên hệ hotline để được hỗ trợ.',
          isOpen: false
        }
      ]
    },
    {
      title: 'Vận chuyển & Giao hàng',
      icon: 'fas fa-truck',
      items: [
        {
          question: 'Thời gian giao hàng là bao lâu?',
          answer: 'Đơn hàng nội thành TP.HCM và Hà Nội sẽ được giao trong 1-2 ngày. Các tỉnh thành khác từ 3-5 ngày làm việc tùy theo khoảng cách.',
          isOpen: false
        },
        {
          question: 'Phí vận chuyển được tính như thế nào?',
          answer: 'Miễn phí vận chuyển cho đơn hàng từ 100.000đ. Đơn hàng dưới 100.000đ sẽ tính phí vận chuyển 10.000đ.',
          isOpen: false
        },
        {
          question: 'Cây được đóng gói như thế nào khi vận chuyển?',
          answer: 'Mỗi cây được đóng gói cẩn thận với hộp carton chống va đập, có lớp xốp bảo vệ và giá đỡ giữ cố định cây trong suốt quá trình vận chuyển.',
          isOpen: false
        }
      ]
    },
    {
      title: 'Chăm sóc cây Bonsai',
      icon: 'fas fa-leaf',
      items: [
        {
          question: 'Làm thế nào để chăm sóc cây Bonsai đúng cách?',
          answer: 'Mỗi loại Bonsai có nhu cầu riêng, nhưng cơ bản cần: tưới nước đều đặn (kiểm tra độ ẩm đất trước khi tưới), ánh sáng phù hợp, bón phân định kỳ, và cắt tỉa để duy trì dáng cây.',
          isOpen: false
        },
        {
          question: 'Cây Bonsai cần ánh sáng như thế nào?',
          answer: 'Hầu hết Bonsai cần ánh sáng tự nhiên 4-6 giờ mỗi ngày. Tránh ánh nắng trực tiếp quá gay gắt vào buổi trưa mùa hè. Một số loại cây trong nhà có thể thích nghi với ánh sáng yếu hơn.',
          isOpen: false
        },
        {
          question: 'Tần suất tưới nước cho cây Bonsai?',
          answer: 'Không có quy tắc cố định, hãy kiểm tra độ ẩm đất bằng cách chọc ngón tay xuống 1-2cm. Nếu đất khô, hãy tưới nước cho đến khi nước chảy ra từ lỗ thoát dưới chậu.',
          isOpen: false
        }
      ]
    },
    {
      title: 'Đổi trả & Bảo hành',
      icon: 'fas fa-exchange-alt',
      items: [
        {
          question: 'Chính sách đổi trả của Ponsai như thế nào?',
          answer: 'Chúng tôi hỗ trợ đổi trả trong vòng 30 ngày nếu cây có vấn đề do lỗi của chúng tôi. Vui lòng giữ nguyên trạng cây và liên hệ ngay khi phát hiện vấn đề.',
          isOpen: false
        },
        {
          question: 'Làm gì nếu cây bị hư hại khi nhận hàng?',
          answer: 'Vui lòng chụp ảnh/quay video ngay khi mở hàng và liên hệ hotline trong vòng 24h. Chúng tôi sẽ hỗ trợ đổi cây mới hoặc hoàn tiền theo yêu cầu của bạn.',
          isOpen: false
        },
        {
          question: 'Ponsai có bảo hành cây không?',
          answer: 'Chúng tôi cam kết cây khỏe mạnh khi giao. Trong 7 ngày đầu, nếu cây có dấu hiệu héo úa không do lỗi chăm sóc, chúng tôi sẽ hỗ trợ tư vấn hoặc đổi cây mới.',
          isOpen: false
        }
      ]
    }
  ];

  toggleFaq(faq: FaqItem): void {
    faq.isOpen = !faq.isOpen;
  }

  filterFaqs(): void {
    const query = this.searchQuery.toLowerCase().trim();
    
    this.faqCategories.forEach(category => {
      category.items.forEach(item => {
        (item as any).isHidden = query && !item.question.toLowerCase().includes(query) && !item.answer.toLowerCase().includes(query);
      });
    });
  }
}
