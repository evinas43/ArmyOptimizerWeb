import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OptimizerPreview } from './optimizer-preview';

describe('OptimizerPreview', () => {
  let component: OptimizerPreview;
  let fixture: ComponentFixture<OptimizerPreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OptimizerPreview],
    }).compileComponents();

    fixture = TestBed.createComponent(OptimizerPreview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
