import { Component, OnInit } from '@angular/core';
import { PoliceAssuranceService } from '../../../../../../core/services/police-assurance.service';
import { PaginatedResponse, PoliceAssurance } from '../../../../../../core/models/PoliceAssurance';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { ProduitAssuranceService } from '../../../../../../core/services/produit-assurance.service';
import { ProduitAssurance } from '../../../../../../core/models/ProduitAssurance';
import { EnumToArrayPipe } from '../../../../../../shared/pipes/enum-to-array.pipe';

enum StatutPoliceAssurance {
  ACTIVE = 'ACTIVE',
  EN_ATTENTE = 'EN_ATTENTE',
  EXPIREE = 'EXPIREE'
}

@Component({
  selector: 'app-police-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, EnumToArrayPipe],
  templateUrl: './police-list.component.html',
  styleUrls: ['./police-list.component.css'],
  providers: [EnumToArrayPipe]
})
export class PoliceListComponent implements OnInit {
  Status = StatutPoliceAssurance;
  polices: PaginatedResponse<PoliceAssurance> = {
    content: [],
    pageable: {},
    totalPages: 0,
    totalElements: 0,
    size: 0,
    number: 0,
    first: true,
    last: true,
    numberOfElements: 0,
    empty: false
  };
  showAddForm = false;
  policeForm: FormGroup;
  produits: ProduitAssurance[] = [];

  constructor(
    private policeAssuranceService: PoliceAssuranceService,
    private produitAssuranceService: ProduitAssuranceService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.policeForm = this.fb.group({
      nom: [''],
      dateDebut: [''],
      dateFin: [''],
      produitAssurance: [''],
      statut: [''],
      primeAnnuelle: ['']
    });
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    console.log('Toggled form. Now showAddForm =', this.showAddForm);
  }

  onSubmit(): void {
    if (this.policeForm.valid) {
      const formValue = this.policeForm.value;
      const selectedProduit = this.produits.find(p => p.idProductAssurance === +formValue.produitAssurance);
      const policeData: PoliceAssurance = {
        ...formValue,
        produitAssurance: selectedProduit!
      };
      console.log(this.policeForm.value.statut);
      this.policeAssuranceService.add(policeData).subscribe({
        next: () => {
          this.loadPoliceAssurances();
          this.showAddForm = false;
          this.policeForm.reset();
        },
        error: (err) => {
          console.error('Erreur lors de l\'ajout de la police:', err);
        }
      });
    }
  }

  ngOnInit(): void {
    this.loadProduits();
    this.loadPoliceAssurances();
  }

  loadPoliceAssurances(): void {
    this.policeAssuranceService.getAll().subscribe({
      next: (response: PaginatedResponse<PoliceAssurance>) => {
        this.polices = response; // This should work now
      },
      error: (error) => {
        console.error('Error loading police assurances:', error);
      }
    });
  }

  loadProduits(): void {
    this.produitAssuranceService.getAll().subscribe({
      next: (data) => this.produits = data,
      error: (error) => console.error('Error loading products:', error)
    });
  }

  deletePolice(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette police d\'assurance ?')) {
      this.policeAssuranceService.delete(id).subscribe(
        () => {
          this.polices.content = this.polices.content.filter(p => p.idPoliceAssurance !== id);
        },
        error => console.error('Error deleting police:', error)
      );
    }
  }

  editPolice(id: number): void {
    this.router.navigate(['/admin/dashboard/insurance/polices/edit', id,]);
  }

  viewPolice(id: number): void {
    this.router.navigate(['/admin/dashboard/insurance/polices/details', id]);
  }

  addNewPoliceAssurance(): void {
    this.router.navigate(['/police-assurance/new']);
  }
}
