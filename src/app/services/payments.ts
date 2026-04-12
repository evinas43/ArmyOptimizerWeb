import { Injectable } from '@angular/core';
import { ApiService } from './api';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class payments {

  constructor(private api: ApiService) { }

  async makePayment(tokens: number): Promise<{ url: string }> {
    return await this.api.post<any>('Payments/create-session', tokens);
  }

  async getPaymentHistory(): Promise<any[]> {
    return await this.api.get<any[]>('Payments/history');
  }

}