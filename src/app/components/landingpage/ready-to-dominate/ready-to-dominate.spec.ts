import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadyToDominate } from './ready-to-dominate';

describe('ReadyToDominate', () => {
  let component: ReadyToDominate;
  let fixture: ComponentFixture<ReadyToDominate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReadyToDominate],
    }).compileComponents();

    fixture = TestBed.createComponent(ReadyToDominate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
