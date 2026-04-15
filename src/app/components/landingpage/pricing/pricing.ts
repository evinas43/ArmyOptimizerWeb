import { Component, HostListener } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { PaymentsService } from '../../../services/payments';

@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.html',
  styleUrl: './pricing.css',
  standalone: false
})
export class Pricing {

  constructor(
    private paymentService: PaymentsService,
    private auth: AuthService
  ) { }

  async buyTokens(tokens: number) {

    if (!this.auth.isLoggedIn()) {

      localStorage.setItem('pendingPayment', JSON.stringify({ tokens }));

      window.location.href = '/login';
      return;
    }

    await this.startPayment(tokens);
  }
  async startPayment(tokens: number) {
    try {
      const res = await this.paymentService.makePayment(tokens);

      console.log('RES:', res); 

      if (!res?.url) {
        console.error('No URL returned');
        return;
      }

      window.location.href = res.url;

    } catch (error) {
      console.error('Error creando pago', error);
    }
  }
}
