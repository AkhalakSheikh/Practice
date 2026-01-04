import { TestBed } from '@angular/core/testing';

import { Connservice } from './connservice';

describe('Connservice', () => {
  let service: Connservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Connservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
