import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaveArmy } from './save-army';

describe('SaveArmy', () => {
  let component: SaveArmy;
  let fixture: ComponentFixture<SaveArmy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SaveArmy],
    }).compileComponents();

    fixture = TestBed.createComponent(SaveArmy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
