import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArmyCard } from './army-card';

describe('ArmyCard', () => {
  let component: ArmyCard;
  let fixture: ComponentFixture<ArmyCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArmyCard],
    }).compileComponents();

    fixture = TestBed.createComponent(ArmyCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
