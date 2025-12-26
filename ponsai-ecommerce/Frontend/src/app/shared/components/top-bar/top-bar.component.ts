import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-top-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="top-bar">
      <div class="container">
        <p class="announcement">
          <i class="fas fa-truck"></i>
          We ship nationwide. Free standard shipping on orders over $75.
        </p>
      </div>
    </div>
  `,
  styles: [`
    .top-bar {
      background-color: #6B8E23;
      color: white;
      padding: 8px 0;
      font-size: 13px;
      text-align: center;
    }

    .announcement {
      margin: 0;
      color: white;

      i {
        margin-right: 8px;
      }
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 15px;
    }
  `]
})
export class TopBarComponent {}
