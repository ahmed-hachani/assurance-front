import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProduitFormComponent } from './produit-form.component';
import { ProduitAssuranceService } from '../../../../../../core/services/produit-assurance.service';
import { Router, ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';
import { TypeProduit } from '../../../../../../core/models/ProduitAssurance';

describe('ProduitFormComponent', () => {
  let component: ProduitFormComponent;
  let fixture: ComponentFixture<ProduitFormComponent>;
  let produitService: jasmine.SpyObj<ProduitAssuranceService>;
  let router: jasmine.SpyObj<Router>;
  let route: ActivatedRoute;

  beforeEach(async () => {
    const produitServiceSpy = jasmine.createSpyObj('ProduitAssuranceService', ['getById', 'add', 'update']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [ProduitFormComponent, ReactiveFormsModule],
      providers: [
        { provide: ProduitAssuranceService, useValue: produitServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: ActivatedRoute, useValue: { snapshot: { params: {} } } }
      ]
    }).compileComponents();

    produitService = TestBed.inject(ProduitAssuranceService) as jasmine.SpyObj<ProduitAssuranceService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    route = TestBed.inject(ActivatedRoute);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProduitFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load produit in edit mode', () => {
    const mockProduit = { idProductAssurance: 1, nom: 'Test', description: 'Test', typeProduit: TypeProduit.SANTE };
    produitService.getById.and.returnValue(of(mockProduit));
    route.snapshot.params = { id: 1 };

    component.ngOnInit();

    expect(component.isEditMode).toBeTrue();
    expect(produitService.getById).toHaveBeenCalledWith(1);
  });

  it('should submit form in add mode', () => {
    const mockProduit = { idProductAssurance: 1, nom: 'Test', description: 'Test', typeProduit: TypeProduit.SANTE };
    produitService.add.and.returnValue(of(mockProduit));
    component.produitForm.setValue(mockProduit);

    component.onSubmit();

    expect(produitService.add).toHaveBeenCalledWith(mockProduit);
    expect(router.navigate).toHaveBeenCalledWith(['/backoffice/assurance/produits']);
  });
}); 