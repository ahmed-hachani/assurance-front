import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PoliceAssuranceService } from '../../../../../../core/services/police-assurance.service';
import { ProduitAssuranceService } from '../../../../../../core/services/produit-assurance.service';
import { ProduitAssurance } from '../../../../../../core/models/ProduitAssurance';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EnumToArrayPipe } from '../../../../../../shared/pipes/enum-to-array.pipe';

enum StatutPoliceAssurance {
  ACTIVE = 'ACTIVE',
  EN_ATTENTE = 'EN_ATTENTE',
  EXPIREE = 'EXPIREE'
}

@Component({
  selector: 'app-police-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, EnumToArrayPipe],
  templateUrl: './police-form.component.html',
  styleUrls: ['./police-form.component.css'],
  providers: [EnumToArrayPipe]
})

export class PoliceFormComponent implements OnInit {
  policeForm: FormGroup;
  isEditMode = false;
  idPoliceAssurance: number | null = null;
  produits: ProduitAssurance[] = [];
  Status = StatutPoliceAssurance;

  constructor(
    private fb: FormBuilder,
    private policeAssuranceService: PoliceAssuranceService,
    private produitAssuranceService: ProduitAssuranceService,
    private route: ActivatedRoute,
    public router: Router
  ) {
    this.policeForm = this.fb.group({
      nom: ['', Validators.required],
      dateDebut: ['', Validators.required],
      dateFin: ['', Validators.required],
      produitAssurance: ['', Validators.required],
      statut: ['', Validators.required],
      primeAnnuelle: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadProduits();
    this.idPoliceAssurance = +this.route.snapshot.params['id'];
    if (this.idPoliceAssurance) {
      this.isEditMode = true;
      this.loadPoliceAssurance();
    }
  }

  loadProduits(): void {
    this.produitAssuranceService.getAll().subscribe({
      next: (data) => this.produits = data,
      error: (error) => console.error('Error loading products:', error)
    });
  }

  loadPoliceAssurance(): void {
    if (this.idPoliceAssurance) {
      this.policeAssuranceService.getById(this.idPoliceAssurance).subscribe(
        police => {
          this.policeForm.patchValue({
            nom: police.nom,
            dateDebut: this.formatDate(police.dateDebut),
            dateFin: this.formatDate(police.dateFin),
            produitAssurance: police.produitAssurance?.idProductAssurance,
            statut: police.statut,
            primeAnnuelle: police.primeAnnuelle
          });
        },
        error => console.error('Error loading police assurance:', error)
      );
    }
  }

  private formatDate(date: string | Date): string {
    const d = new Date(date);
    const month = ('0' + (d.getMonth() + 1)).slice(-2);
    const day = ('0' + d.getDate()).slice(-2);
    return `${d.getFullYear()}-${month}-${day}`;
  }

  onSubmit(): void {
    if (this.policeForm.valid) {
      const formValue = this.policeForm.value;
      const selectedProduit = this.produits.find(p => p.idProductAssurance === +formValue.produitAssurance);
      const policeData = {
        ...formValue,
        produitAssurance: selectedProduit
      };

      if (this.isEditMode && this.idPoliceAssurance) {
        this.policeAssuranceService.update(this.idPoliceAssurance, policeData).subscribe(
          () => this.router.navigate(['/admin/dashboard/insurance/polices']),
          error => console.error('Error updating police assurance:', error)
        );
      } else {
        this.policeAssuranceService.create(policeData).subscribe(
          () => this.router.navigate(['/admin/dashboard/insurance/polices']),
          error => console.error('Error creating police assurance:', error)
        );
      }
    }
  }
}
