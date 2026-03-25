import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitItem } from './unit-item';

describe('UnitItem', () => {
  let component: UnitItem;
  let fixture: ComponentFixture<UnitItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnitItem],
    }).compileComponents();

    fixture = TestBed.createComponent(UnitItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
