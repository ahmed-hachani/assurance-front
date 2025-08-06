import { TestBed } from '@angular/core/testing';

import { PaiementPoliceAssuranceServiceService } from './paiement-police-assurance-service.service';

describe('PaiementPoliceAssuranceServiceService', () => {
  let service: PaiementPoliceAssuranceServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PaiementPoliceAssuranceServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
