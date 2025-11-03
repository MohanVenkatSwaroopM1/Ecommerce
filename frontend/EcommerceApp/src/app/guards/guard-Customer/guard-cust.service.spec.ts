import { TestBed } from '@angular/core/testing';

import { GuardCustService } from './guard-cust.service';

describe('GuardCustService', () => {
  let service: GuardCustService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GuardCustService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
