// payment-form/payment-form.component.ts
import { Component, NgModule, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PaiementPoliceAssuranceService } from '../../../../../../../core/services/paiement-police-assurance-service.service';
import {PaiementPoliceAssurance} from '../../../../../../../core/models/PaiementPoliceAssurance';
import { PoliceAssuranceService } from '../../../../../../../core/services/police-assurance.service';
import { StatutPaiementPoliceAssurance } from '../../../../../../../core/models/PaiementPoliceAssurance';
import { PaginatedResponse, PoliceAssurance } from '../../../../../../../core/models/PoliceAssurance';
import { CommonModule } from '@angular/common';
import { ProduitAssurance } from '../../../../../../../core/models/ProduitAssurance';
import { ProduitAssuranceService } from '../../../../../../../core/services/produit-assurance.service';

@Component({
  selector: 'app-payment-form',
  standalone: true,
  imports: [CommonModule, FormsModule,ReactiveFormsModule,],
  templateUrl: './payment-form.component.html',
  styleUrls: ['./payment-form.component.css']
})
export class PaymentFormComponent implements OnInit {
  paymentForm: FormGroup;
  isEditMode = false;
  paymentId?: number;
  isLoading = false;
  errorMessage = '';
  polices: PoliceAssurance[] = [];
  statusOptions = Object.values(StatutPaiementPoliceAssurance);
  produitAssurance: ProduitAssurance[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private produitAssuranceService: ProduitAssuranceService,
    private PaiementPoliceAssuranceService: PaiementPoliceAssuranceService,
    private policeService: PoliceAssuranceService
  ) {
    this.paymentForm = this.fb.group({
      montant: ['', [Validators.required, Validators.min(0)]],
      datePaiement: ['', Validators.required],
      statut: ['', Validators.required],
      produitAssurance: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadProduits(); // Load produits like in add form

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.paymentId = +params['id'];
        this.loadPaiementPoliceAssurance(this.paymentId);
      }
    });
  }
  goBack(): void {
    this.router.navigate(['/admin/dashboard/insurance/paiements']);
  }
  loadProduits(): void {
    this.produitAssuranceService.getAll().subscribe({
      next: (data) => {
        this.produitAssurance = data;
      },
      error: (err) => {
        console.error('Failed to load produits', err);
      }
    });
  }
  loadPolicies(): void {
    this.policeService.getAll().subscribe({
      next: (response: PaginatedResponse<PoliceAssurance>) => {
        this.polices = response.content; // Access the content array
      },
      error: (err: any) => {
        console.error('Failed to load policies', err);
      }
    });
  }

  loadPaiementPoliceAssurance(id: number): void {
    this.isLoading = true;
    this.PaiementPoliceAssuranceService.getPaiementById(id).subscribe({
      next: (PaiementPoliceAssurance) => {
        this.paymentForm.patchValue({
          montant: PaiementPoliceAssurance.montant,
          datePaiement: new Date(PaiementPoliceAssurance.datePaiement).toISOString().substring(0, 10),
          statut: PaiementPoliceAssurance.statut,
          policeId: PaiementPoliceAssurance.idPaiementPoliceAssurance?.valueOf()
        });
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load payment details.';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  onSubmit(): void {
    if (this.paymentForm.valid && this.isEditMode && this.paymentId) {
      const formValue = this.paymentForm.value;
  
      const produit = this.produitAssurance.find(p => p.idProductAssurance === +formValue.produitAssurance);
  
      const payload = {
        ...formValue,
        produitAssurance: produit // assuming backend accepts full object
      };
  
      this.PaiementPoliceAssuranceService.updatePaiement(this.paymentId, payload).subscribe({
        next: () => {
          this.router.navigate(['/admin/dashboard/insurance/paiements']);
        },
        error: (err) => {
          this.errorMessage = 'Failed to update payment. Please try again.';
          console.error(err);
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/payments']);
  }
}
