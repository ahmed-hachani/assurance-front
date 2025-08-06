import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProduitAssuranceService } from '../../../../../../core/services/produit-assurance.service';
import { ProduitAssurance, TypeProduitAssurance } from '../../../../../../core/models/ProduitAssurance';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produit-form',
  templateUrl: './produit-form.component.html',
  styleUrls: ['./produit-form.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule]
})
export class ProduitFormComponent implements OnInit {
  produitForm: FormGroup;
  isEditMode = false;
  produitId: number | null = null;
  TypeProduit = TypeProduitAssurance;
  typeProduitOptions = Object.values(TypeProduitAssurance);

  constructor(
    private fb: FormBuilder,
    private produitService: ProduitAssuranceService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.produitForm = this.fb.group({
      nomProduct: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      typeProduit: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.produitId = this.route.snapshot.params['id'];
    if (this.produitId) {
      this.isEditMode = true;
      this.loadProduit();
    }
  }

  loadProduit(): void {
    if (this.produitId) {
      this.produitService.getById(this.produitId).subscribe(
        (produit) => {
          this.produitForm.patchValue(produit);
        },
        (error) => {
          console.error('Erreur lors du chargement du produit:', error);
        }
      );
    }
  }

  onSubmit(): void {
    if (this.produitForm.valid) {
      const produit: ProduitAssurance = {
        ...this.produitForm.value,
        idProductAssurance: this.produitId 
      };
      
      if (this.isEditMode && this.produitId) {
        this.produitService.update(this.produitId, produit).subscribe(
          () => {
            this.router.navigate(['/admin/dashboard/insurance/produits']);
          },
          (error) => {
            console.error('Erreur lors de la mise à jour du produit:', error);
          }
        );
      } else {
        this.produitService.add(produit).subscribe(
          () => {
            this.router.navigate(['/backoffice/assurance/produits']);
          },
          (error) => {
            console.error('Erreur lors de l\'ajout du produit:', error);
          }
        );
      }
    }
  }
} 