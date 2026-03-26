import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArmyList } from './army-list';

describe('ArmyList', () => {
  let component: ArmyList;
  let fixture: ComponentFixture<ArmyList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArmyList],
    }).compileComponents();

    fixture = TestBed.createComponent(ArmyList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
