// payment-details/payment-details.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PaiementPoliceAssuranceService } from '../../../../../../../core/services/paiement-police-assurance-service.service';
import { PaiementPoliceAssurance } from '../../../../../../../core/models/PaiementPoliceAssurance';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment-details',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule,],
  templateUrl: './payment-details.component.html',
  styleUrls: ['./payment-details.component.css']
})
export class PaymentDetailsComponent implements OnInit {
  payment?: PaiementPoliceAssurance;
  isLoading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private PaiementPoliceAssuranceService: PaiementPoliceAssuranceService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.loadPayment(id);
  }

  loadPayment(id: number): void {
    this.isLoading = true;
    this.PaiementPoliceAssuranceService.getPaiementById(id).subscribe({
      next: (data) => {
        this.payment = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load payment details.';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  editPayment(): void {
    this.router.navigate(['/payments/edit', this.payment?.idPaiementPoliceAssurance]);
  }

  goBack(): void {
    this.router.navigate(['/payments']);
  }
}
