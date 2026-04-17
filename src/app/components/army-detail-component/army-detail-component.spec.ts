import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArmyDetailComponent } from './army-detail-component';

describe('ArmyDetailComponent', () => {
  let component: ArmyDetailComponent;
  let fixture: ComponentFixture<ArmyDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArmyDetailComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ArmyDetailComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
