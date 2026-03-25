import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArmyDetail } from './army-detail';

describe('ArmyDetail', () => {
  let component: ArmyDetail;
  let fixture: ComponentFixture<ArmyDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArmyDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(ArmyDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
