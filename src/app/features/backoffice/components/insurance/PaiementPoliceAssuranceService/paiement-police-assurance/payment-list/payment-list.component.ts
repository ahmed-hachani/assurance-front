// payment-list/payment-list.component.ts
import { Component, OnInit } from '@angular/core';
import { PaiementPoliceAssuranceService } from '../../../../../../../core/services/paiement-police-assurance-service.service';
import { PaiementPoliceAssurance } from '../../../../../../../core/models/PaiementPoliceAssurance';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { PoliceAssuranceService } from '../../../../../../../core/services/police-assurance.service';
import { PaginatedResponse, PoliceAssurance } from '../../../../../../../core/models/PoliceAssurance';
import { ProduitAssuranceService } from '../../../../../../../core/services/produit-assurance.service';
import { ProduitAssurance } from '../../../../../../../core/models/ProduitAssurance';

@Component({
  selector: 'app-payment-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './payment-list.component.html',
  styleUrls: ['./payment-list.component.css']
})
export class PaymentListComponent implements OnInit {
  payments: PaiementPoliceAssurance[] = [];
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
    isLoading = true;
  errorMessage = '';
  showAddForm = false;
  paymentForm: FormGroup;
  produits: ProduitAssurance[] = [];

  constructor(
    private PaiementPoliceAssuranceService: PaiementPoliceAssuranceService,
    private policeService: PoliceAssuranceService,
    private router: Router,
    private fb: FormBuilder,
    private produitAssuranceService: ProduitAssuranceService
  ) {
    this.paymentForm = this.fb.group({
      montant: [''],
      datePaiement: [''],
      produitAssurance: [''],
      statut: ['']
    });
  }




  ngOnInit(): void {
    this.loadPayments();
    this.loadProduits();
    }

  /* loadPolice(): void {
      this.policeService.getAll().subscribe({
        next: (response: PaginatedResponse<PoliceAssurance>) => {
          this.polices = response; // This should work now
        },
        error: (error) => {
          console.error('Error loading police assurances:', error);
        }
      });
    } */
      loadProduits(): void {
        this.produitAssuranceService.getAll().subscribe({
          next: (data) => this.produits = data,
          error: (error) => console.error('Error loading products:', error)
        });
      }
  loadPayments(): void {
    this.isLoading = true;
    this.PaiementPoliceAssuranceService.getAllPaiements().subscribe({
      next: (data) => {
        this.payments = data;
        this.isLoading = false;
        console.table( this.payments);
      },
      error: (err) => {
        this.errorMessage = 'Failed to load payments. Please try again later.';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  editPayment(id: number): void {
    if (id) { // Add this null check
      this.router.navigate(['/admin/dashboard/insurance/paiements/edit', id]);
    } else {
      console.error('Cannot edit payment: ID is undefined');
    }
  }

  viewPayment(id: number): void {
    this.router.navigate(['/admin/dashboard/insurance/paiements/details', id]);
  }

  deletePayment(id: number): void {
    if (confirm('Are you sure you want to delete this payment?')) {
      this.PaiementPoliceAssuranceService.deletePaiement(id).subscribe({
        next: () => {
          this.loadPayments();
        },
        error: (err) => {
          this.errorMessage = 'Failed to delete payment. Please try again.';
          console.error(err);
        }
      });
    }
  }

  addNewPayment(): void {
    this.router.navigate(['/payments/new']);
  }

  onSubmit(): void {
    if (this.paymentForm.valid) {
      const formValue = this.paymentForm.value;
      const produitId = formValue.produitAssurance;
  
      const produit = this.produits.find(p => p.idProductAssurance === +produitId);
      const payload = {
        ...formValue,
        produitAssurance: produit  // Optional: if backend expects full object
      };
  
      this.PaiementPoliceAssuranceService.addPaiement(payload).subscribe({
        next: () => {
          this.loadPayments();
          this.showAddForm = false;
          this.paymentForm.reset();
        },
        error: (err) => {
          this.errorMessage = 'Failed to add payment. Please try again.';
          console.error(err);
        }
      });
    }
  }
  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
  }
}
