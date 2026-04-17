import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAllArmiesComponent } from './view-all-armies-component';

describe('ViewAllArmiesComponent', () => {
  let component: ViewAllArmiesComponent;
  let fixture: ComponentFixture<ViewAllArmiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAllArmiesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewAllArmiesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
