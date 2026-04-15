import { Injectable } from '@angular/core';
import { ApiService } from './api';
import { Payment } from '../Interfaces/Payment';
import { PaymentSession } from '../Interfaces/PaymentSession';

@Injectable({
  providedIn: 'root'
})
export class PaymentsService {

  constructor(private api: ApiService) {}

  async makePayment(tokens: number): Promise<{ url: string }> {
    return await this.api.post<{ url: string }>('Payments/create-session', tokens);
  }

  async getPaymentHistory(): Promise<Payment[]> {
    return await this.api.get<Payment[]>('Payments/history');
  }

  async getPaymentSession(sessionId: string): Promise<PaymentSession> {
    return await this.api.get<PaymentSession>(
      `Payments/payment-session?sessionId=${sessionId}`
    );
  }
}