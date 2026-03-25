import { TestBed } from '@angular/core/testing';

import { Optimizer } from './optimizer';

describe('Optimizer', () => {
  let service: Optimizer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Optimizer);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
