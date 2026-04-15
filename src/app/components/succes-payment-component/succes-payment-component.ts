import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PaymentsService } from '../../services/payments';
import { ArmyService } from '../../services/army-service';

@Component({
  selector: 'app-succes-payment-component',
  templateUrl: './succes-payment-component.html',
  styleUrl: './succes-payment-component.css',
  standalone: false,
})
export class SuccesPaymentComponent implements OnInit {

  payment: any;
  tokens = 0;
  addedTokens = 0;
  isLogged = false;
  hasPaymentDetails = false;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private payments: PaymentsService,
    private armyService: ArmyService
  ) { }

  async ngOnInit() {

    this.isLogged = !!localStorage.getItem('token');

    const sessionId = this.route.snapshot.queryParamMap.get('session_id');

    if (sessionId) {
      try {
        const data = await this.payments.getPaymentSession(sessionId);

        this.payment = data;
        this.addedTokens = this.extractTokens(data.description);


        this.hasPaymentDetails = !!data?.id;

        await new Promise(r => setTimeout(r, 1000));

      } catch (e) {
        console.error(e);
        this.hasPaymentDetails = false;
      }
    }

    if (this.isLogged) {
      await this.loadTokensWithRetry();
    }
  }

  extractTokens(description: string): number {
    const match = description?.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }

  async getUserTokens(): Promise<number> {
    return await this.armyService.getTokens().then(res => res.tokens);
  }

  async loadTokensWithRetry() {
    for (let i = 0; i < 5; i++) {
      try {
        const tokens = await this.getUserTokens();

        if (tokens > 0) {
          this.tokens = tokens;
          return;
        }

      } catch {
      }

      await new Promise(r => setTimeout(r, 1000));
    }


    try {
      this.tokens = await this.getUserTokens();
    } catch { }
  }

  goHome() {
    this.router.navigate(['/home']);
  }

  goPlans() {
    this.router.navigate(['/landingPage'], { fragment: 'pricing' });
  }
}