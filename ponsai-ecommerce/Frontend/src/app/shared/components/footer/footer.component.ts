import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  newsletterEmail = '';

  subscribeNewsletter(): void {
    if (this.newsletterEmail) {
      // Handle newsletter subscription
      console.log('Subscribed:', this.newsletterEmail);
      this.newsletterEmail = '';
      alert('Thank you for subscribing!');
    }
  }
}
