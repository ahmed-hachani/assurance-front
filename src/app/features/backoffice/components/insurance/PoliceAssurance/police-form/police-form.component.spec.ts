import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PoliceFormComponent } from './police-form.component';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PoliceAssuranceService } from '../../../../core/services/police-assurance.service';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';

describe('PoliceFormComponent', () => {
  let component: PoliceFormComponent;
  let fixture: ComponentFixture<PoliceFormComponent>;
  let policeAssuranceService: jasmine.SpyObj<PoliceAssuranceService>;
  let router: jasmine.SpyObj<Router>;
  let activatedRoute: any;

  beforeEach(async () => {
    const policeAssuranceServiceSpy = jasmine.createSpyObj('PoliceAssuranceService', [
      'getPoliceAssuranceById',
      'createPoliceAssurance',
      'updatePoliceAssurance'
    ]);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    activatedRoute = {
      snapshot: {
        params: {}
      }
    };

    await TestBed.configureTestingModule({
      declarations: [ PoliceFormComponent ],
      imports: [ ReactiveFormsModule ],
      providers: [
        FormBuilder,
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
    fixture = TestBed.createComponent(PoliceFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty values in create mode', () => {
    expect(component.policeForm.get('numeroPolice')?.value).toBe('');
    expect(component.policeForm.get('dateDebut')?.value).toBe('');
    expect(component.policeForm.get('dateFin')?.value).toBe('');
    expect(component.policeForm.get('prime')?.value).toBe('');
    expect(component.policeForm.get('statut')?.value).toBe('ACTIVE');
  });

  it('should load police assurance data in edit mode', () => {
    const mockPoliceAssurance = {
      id: 1,
      numeroPolice: 'POL001',
      dateDebut: '2024-01-01',
      dateFin: '2024-12-31',
      prime: 1000,
      statut: 'ACTIVE'
    };

    activatedRoute.snapshot.params['id'] = 1;
    policeAssuranceService.getPoliceAssuranceById.and.returnValue(of(mockPoliceAssurance));

    component.ngOnInit();

    expect(component.isEditMode).toBeTrue();
    expect(policeAssuranceService.getPoliceAssuranceById).toHaveBeenCalledWith(1);
    expect(component.policeForm.get('numeroPolice')?.value).toBe(mockPoliceAssurance.numeroPolice);
  });

  it('should create new police assurance', () => {
    const mockPoliceAssurance = {
      numeroPolice: 'POL001',
      dateDebut: '2024-01-01',
      dateFin: '2024-12-31',
      prime: 1000,
      statut: 'ACTIVE'
    };

    policeAssuranceService.createPoliceAssurance.and.returnValue(of(mockPoliceAssurance));
    component.policeForm.patchValue(mockPoliceAssurance);

    component.onSubmit();

    expect(policeAssuranceService.createPoliceAssurance).toHaveBeenCalledWith(mockPoliceAssurance);
    expect(router.navigate).toHaveBeenCalledWith(['/police-assurance']);
  });

  it('should update existing police assurance', () => {
    const mockPoliceAssurance = {
      id: 1,
      numeroPolice: 'POL001',
      dateDebut: '2024-01-01',
      dateFin: '2024-12-31',
      prime: 1000,
      statut: 'ACTIVE'
    };

    component.policeId = 1;
    component.isEditMode = true;
    policeAssuranceService.updatePoliceAssurance.and.returnValue(of(mockPoliceAssurance));
    component.policeForm.patchValue(mockPoliceAssurance);

    component.onSubmit();

    expect(policeAssuranceService.updatePoliceAssurance).toHaveBeenCalledWith(1, mockPoliceAssurance);
    expect(router.navigate).toHaveBeenCalledWith(['/police-assurance']);
  });
}); 