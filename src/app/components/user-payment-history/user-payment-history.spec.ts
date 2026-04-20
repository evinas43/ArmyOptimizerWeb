import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserPaymentHistory } from './user-payment-history';

describe('UserPaymentHistory', () => {
  let component: UserPaymentHistory;
  let fixture: ComponentFixture<UserPaymentHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserPaymentHistory],
    }).compileComponents();

    fixture = TestBed.createComponent(UserPaymentHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
