import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cancel-payment-component',
  templateUrl: './cancel-payment-component.html',
  styleUrl: './cancel-payment-component.css',
  standalone: false,
})
export class CancelPaymentComponent {

  constructor(private router: Router) { }


  goHome() {
    this.router.navigate(['/landingPage']);
  }

  tryAgain() {
    this.router.navigate(['/landingPage'], { fragment: 'pricing' });
  }

}
