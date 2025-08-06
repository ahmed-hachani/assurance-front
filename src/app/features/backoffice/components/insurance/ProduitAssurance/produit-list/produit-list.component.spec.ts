import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProduitListComponent } from './produit-list.component';
import { ProduitAssuranceService } from '../../../../../../core/services/produit-assurance.service';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { TypeProduitAssurance } from '../../../../../../core/models/ProduitAssurance';

describe('ProduitListComponent', () => {
  let component: ProduitListComponent;
  let fixture: ComponentFixture<ProduitListComponent>;
  let produitService: jasmine.SpyObj<ProduitAssuranceService>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const produitServiceSpy = jasmine.createSpyObj('ProduitAssuranceService', ['getAll', 'delete']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [ProduitListComponent],
      providers: [
        { provide: ProduitAssuranceService, useValue: produitServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    produitService = TestBed.inject(ProduitAssuranceService) as jasmine.SpyObj<ProduitAssuranceService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProduitListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load produits on init', () => {
    const mockProduits = [{ idProductAssurance: 1, nom: 'Test', description: 'Test', typeProduit: TypeProduitAssurance.SANTE }];
    produitService.getAll.and.returnValue(of(mockProduits));

    component.ngOnInit();

    expect(produitService.getAll).toHaveBeenCalled();
    expect(component.produits).toEqual(mockProduits);
  });

  it('should navigate to edit page', () => {
    const id = 1;
    component.editProduit(id);
    expect(router.navigate).toHaveBeenCalledWith(['/backoffice/assurance/produits/edit', id]);
  });

  it('should navigate to details page', () => {
    const id = 1;
    component.viewDetails(id);
    expect(router.navigate).toHaveBeenCalledWith(['/backoffice/assurance/produits/details', id]);
  });
}); 