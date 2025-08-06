import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PoliceListComponent } from './police-list.component';
import { PoliceAssuranceService } from '../../../../core/services/police-assurance.service';
import { Router } from '@angular/router';
import { of } from 'rxjs';

describe('PoliceListComponent', () => {
  let component: PoliceListComponent;
  let fixture: ComponentFixture<PoliceListComponent>;
  let policeAssuranceService: jasmine.SpyObj<PoliceAssuranceService>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const policeAssuranceServiceSpy = jasmine.createSpyObj('PoliceAssuranceService', [
      'getAllPoliceAssurances',
      'deletePoliceAssurance'
    ]);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      declarations: [ PoliceListComponent ],
      providers: [
        { provide: PoliceAssuranceService, useValue: policeAssuranceServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    })
    .compileComponents();

    policeAssuranceService = TestBed.inject(PoliceAssuranceService) as jasmine.SpyObj<PoliceAssuranceService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PoliceListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load police assurances on init', () => {
    const mockPoliceAssurances = [
      { id: 1, numeroPolice: 'POL001', dateDebut: new Date(), dateFin: new Date(), prime: 1000, statut: 'ACTIVE' }
    ];
    policeAssuranceService.getAllPoliceAssurances.and.returnValue(of(mockPoliceAssurances));

    fixture.detectChanges();

    expect(policeAssuranceService.getAllPoliceAssurances).toHaveBeenCalled();
    expect(component.policeAssurances).toEqual(mockPoliceAssurances);
  });

  it('should delete police assurance', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    const mockId = 1;
    policeAssuranceService.deletePoliceAssurance.and.returnValue(of(void 0));
    component.policeAssurances = [
      { id: 1, numeroPolice: 'POL001', dateDebut: new Date(), dateFin: new Date(), prime: 1000, statut: 'ACTIVE' }
    ];

    component.deletePoliceAssurance(mockId);

    expect(policeAssuranceService.deletePoliceAssurance).toHaveBeenCalledWith(mockId);
    expect(component.policeAssurances.length).toBe(0);
  });

  it('should navigate to edit page', () => {
    const mockId = 1;
    component.editPoliceAssurance(mockId);
    expect(router.navigate).toHaveBeenCalledWith(['/police-assurance', mockId, 'edit']);
  });

  it('should navigate to details page', () => {
    const mockId = 1;
    component.viewPoliceAssurance(mockId);
    expect(router.navigate).toHaveBeenCalledWith(['/police-assurance', mockId]);
  });

  it('should navigate to new police assurance page', () => {
    component.addNewPoliceAssurance();
    expect(router.navigate).toHaveBeenCalledWith(['/police-assurance/new']);
  });
}); 