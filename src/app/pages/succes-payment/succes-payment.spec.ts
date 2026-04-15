import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccesPayment } from './succes-payment';

describe('SuccesPayment', () => {
  let component: SuccesPayment;
  let fixture: ComponentFixture<SuccesPayment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuccesPayment],
    }).compileComponents();

    fixture = TestBed.createComponent(SuccesPayment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
