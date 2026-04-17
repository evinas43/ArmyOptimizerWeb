import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAllArmies } from './view-all-armies';

describe('ViewAllArmies', () => {
  let component: ViewAllArmies;
  let fixture: ComponentFixture<ViewAllArmies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAllArmies],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewAllArmies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
