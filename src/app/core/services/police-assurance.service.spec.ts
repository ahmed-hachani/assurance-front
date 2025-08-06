import { TestBed } from '@angular/core/testing';

import { PoliceAssuranceService } from './police-assurance.service';

describe('PoliceAssuranceService', () => {
  let service: PoliceAssuranceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PoliceAssuranceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
