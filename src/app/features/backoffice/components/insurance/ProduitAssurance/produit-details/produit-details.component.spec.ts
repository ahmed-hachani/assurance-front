import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProduitDetailsComponent } from './produit-details.component';
import { ProduitAssuranceService } from '../../../../../../core/services/produit-assurance.service';
import { Router, ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { TypeProduit } from '../../../../../../core/models/ProduitAssurance';

describe('ProduitDetailsComponent', () => {
  let component: ProduitDetailsComponent;
  let fixture: ComponentFixture<ProduitDetailsComponent>;
  let produitService: jasmine.SpyObj<ProduitAssuranceService>;
  let router: jasmine.SpyObj<Router>;
  let route: ActivatedRoute;

  beforeEach(async () => {
    const produitServiceSpy = jasmine.createSpyObj('ProduitAssuranceService', ['getById']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [ProduitDetailsComponent],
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
    fixture = TestBed.createComponent(ProduitDetailsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load produit details', () => {
    const mockProduit = { idProductAssurance: 1, nom: 'Test', description: 'Test', typeProduit: TypeProduit.SANTE };
    produitService.getById.and.returnValue(of(mockProduit));
    route.snapshot.params = { id: 1 };

    component.ngOnInit();

    expect(produitService.getById).toHaveBeenCalledWith(1);
    expect(component.produit).toEqual(mockProduit);
    expect(component.loading).toBeFalse();
  });

  it('should navigate to edit page', () => {
    component.produit = { idProductAssurance: 1, nom: 'Test', description: 'Test', typeProduit: TypeProduit.SANTE };
    component.editProduit();
    expect(router.navigate).toHaveBeenCalledWith(['/backoffice/assurance/produits/edit', 1]);
  });

  it('should navigate back to list', () => {
    component.goBack();
    expect(router.navigate).toHaveBeenCalledWith(['/backoffice/assurance/produits']);
  });
}); 