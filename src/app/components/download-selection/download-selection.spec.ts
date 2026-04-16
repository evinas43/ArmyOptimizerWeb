import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownloadSelection } from './download-selection';

describe('DownloadSelection', () => {
  let component: DownloadSelection;
  let fixture: ComponentFixture<DownloadSelection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DownloadSelection],
    }).compileComponents();

    fixture = TestBed.createComponent(DownloadSelection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
