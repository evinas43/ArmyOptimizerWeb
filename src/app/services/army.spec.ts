import { TestBed } from '@angular/core/testing';

import { Army } from './army';

describe('Army', () => {
  let service: Army;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Army);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
