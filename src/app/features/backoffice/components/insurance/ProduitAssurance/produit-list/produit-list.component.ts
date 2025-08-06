import { Component, OnInit } from '@angular/core';
import { ProduitAssuranceService } from '../../../../../../core/services/produit-assurance.service';
import { ProduitAssurance, TypeProduitAssurance } from '../../../../../../core/models/ProduitAssurance';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EnumToArrayPipe } from '../../../../../../core/pipes/enum-to-array.pipe';

@Component({
  selector: 'app-produit-list',
  templateUrl: './produit-list.component.html',
  styleUrls: ['./produit-list.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule, EnumToArrayPipe]
})
export class ProduitListComponent implements OnInit {
  produits: ProduitAssurance[] = [];
  TypeProduitAssurance = TypeProduitAssurance;
  showAddForm = false;
  produitForm: FormGroup;

  constructor(
    private produitService: ProduitAssuranceService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.produitForm = this.fb.group({
      nomProduct: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      typeProduit: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadProduits();
  }

  loadProduits(): void {
    this.produitService.getAll().subscribe(
      (data) => {
        this.produits = data;
      },
      (error) => {
        console.error('Erreur lors du chargement des produits:', error);
      }
    );
  }

  editProduit(id: number): void {
    this.router.navigate(['/admin/dashboard/insurance/produits/edit', id]);
  }

  deleteProduit(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.produitService.delete(id).subscribe(
        () => {
          this.loadProduits();
        },
        (error) => {
          console.error('Erreur lors de la suppression du produit:', error);
        }
      );
    }
  }

  viewDetails(id: number): void {
    this.router.navigate(['/admin/dashboard/insurance/produits/details', id]);
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
  }

  onSubmit(): void {
    if (this.produitForm.valid) {
      const produitData = this.produitForm.value;
      this.produitService.add(produitData).subscribe({
        next: () => {
          this.loadProduits();
          this.showAddForm = false;
          this.produitForm.reset();
        },
        error: (err) => {
          console.error('Erreur lors de l\'ajout du produit:', err);
        }
      });
    }
  }
} 