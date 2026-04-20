import { Component, OnInit } from '@angular/core';
import { PaymentsService } from '../../services/payments';

@Component({
  selector: 'app-user-payment-history',
  templateUrl: './user-payment-history.html',
  styleUrl: './user-payment-history.css',
  standalone: false,
})
export class UserPaymentHistory implements OnInit {

  transactions: any[] = [];

  currentPage = 1;
  pageSize = 5;

  constructor(private paymentService: PaymentsService) { }

  ngOnInit() {
    this.loadPaymentHistory();
  }

  async loadPaymentHistory() {
    this.transactions = await this.paymentService.getPaymentHistory();
  }

  get paginatedTransactions() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.transactions.slice(start, start + this.pageSize);
  }

  get totalPages() {
    return Math.ceil(this.transactions.length / this.pageSize);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }

  prevPage() {
    if (this.currentPage > 1) this.currentPage--;
  }
}
