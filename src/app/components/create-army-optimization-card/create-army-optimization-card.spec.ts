import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateArmyOptimizationCard } from './create-army-optimization-card';

describe('CreateArmyOptimizationCard', () => {
  let component: CreateArmyOptimizationCard;
  let fixture: ComponentFixture<CreateArmyOptimizationCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateArmyOptimizationCard],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateArmyOptimizationCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
