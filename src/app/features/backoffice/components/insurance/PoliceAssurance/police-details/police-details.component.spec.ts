import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PoliceDetailsComponent } from './police-details.component';
import { PoliceAssuranceService } from '../../../../core/services/police-assurance.service';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';

describe('PoliceDetailsComponent', () => {
  let component: PoliceDetailsComponent;
  let fixture: ComponentFixture<PoliceDetailsComponent>;
  let policeAssuranceService: jasmine.SpyObj<PoliceAssuranceService>;
  let router: jasmine.SpyObj<Router>;
  let activatedRoute: any;

  beforeEach(async () => {
    const policeAssuranceServiceSpy = jasmine.createSpyObj('PoliceAssuranceService', [
      'getPoliceAssuranceById'
    ]);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    activatedRoute = {
      snapshot: {
        params: { id: 1 }
      }
    };

    await TestBed.configureTestingModule({
      declarations: [ PoliceDetailsComponent ],
      providers: [
        { provide: PoliceAssuranceService, useValue: policeAssuranceServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: ActivatedRoute, useValue: activatedRoute }
      ]
    })
    .compileComponents();

    policeAssuranceService = TestBed.inject(PoliceAssuranceService) as jasmine.SpyObj<PoliceAssuranceService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PoliceDetailsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load police assurance on init', () => {
    const mockPoliceAssurance = {
      id: 1,
      numeroPolice: 'POL001',
      dateDebut: '2024-01-01',
      dateFin: '2024-12-31',
      prime: 1000,
      statut: 'ACTIVE'
    };

    policeAssuranceService.getPoliceAssuranceById.and.returnValue(of(mockPoliceAssurance));

    fixture.detectChanges();

    expect(policeAssuranceService.getPoliceAssuranceById).toHaveBeenCalledWith(1);
    expect(component.policeAssurance).toEqual(mockPoliceAssurance);
    expect(component.isLoading).toBeFalse();
  });

  it('should handle error when loading police assurance', () => {
    policeAssuranceService.getPoliceAssuranceById.and.returnValue(of(null));

    fixture.detectChanges();

    expect(component.policeAssurance).toBeNull();
    expect(component.isLoading).toBeFalse();
  });

  it('should navigate to edit page', () => {
    component.policeAssurance = {
      id: 1,
      numeroPolice: 'POL001',
      dateDebut: '2024-01-01',
      dateFin: '2024-12-31',
      prime: 1000,
      statut: 'ACTIVE'
    };

    component.editPoliceAssurance();

    expect(router.navigate).toHaveBeenCalledWith(['/police-assurance', 1, 'edit']);
  });

  it('should navigate back to list', () => {
    component.goBack();
    expect(router.navigate).toHaveBeenCalledWith(['/police-assurance']);
  });
}); 