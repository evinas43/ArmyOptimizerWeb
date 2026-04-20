import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ArmyService } from '../../services/army-service';
import { Router } from '@angular/router';
import { PaymentsService } from '../../services/payments';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-balance-component',
  templateUrl: './user-balance-component.html',
  styleUrl: './user-balance-component.css',
  standalone: false,
})
export class UserBalanceComponent implements OnInit {

  tokens: number | null = null;
  packs = [
    { tokens: 1, price: '€0.99' },
    { tokens: 7, price: '€5.99', popular: true },
    { tokens: 12, price: '€11.99' }
  ];
  selectedPack: number | null = null;

  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();

  constructor(private armyService: ArmyService, private cdr: ChangeDetectorRef, private router: Router, private paymentService: PaymentsService, private auth: AuthService) { }

  ngOnInit() {
    this.loadUserBalance();
  }

  close() {
    this.visible = false;
    this.visibleChange.emit(this.visible);
  }

  async loadUserBalance() {
    const res = await this.armyService.getTokens();
    this.tokens = res.tokens;
    this.cdr.detectChanges();
  }

  async viewPlans() {
    this.router.navigate(['/landingPage'], { fragment: 'pricing' });
  }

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
  togglePack(tokens: number) {
    this.selectedPack = this.selectedPack === tokens ? null : tokens;
  }
}
