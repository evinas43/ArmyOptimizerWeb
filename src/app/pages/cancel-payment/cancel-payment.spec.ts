import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancelPayment } from './cancel-payment';

describe('CancelPayment', () => {
  let component: CancelPayment;
  let fixture: ComponentFixture<CancelPayment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancelPayment],
    }).compileComponents();

    fixture = TestBed.createComponent(CancelPayment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
