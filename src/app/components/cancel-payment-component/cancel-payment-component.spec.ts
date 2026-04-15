import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancelPaymentComponent } from './cancel-payment-component';

describe('CancelPaymentComponent', () => {
  let component: CancelPaymentComponent;
  let fixture: ComponentFixture<CancelPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancelPaymentComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CancelPaymentComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
