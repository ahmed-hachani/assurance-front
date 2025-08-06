import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProduitAssuranceService } from '../../../../../../core/services/produit-assurance.service';
import { ProduitAssurance } from '../../../../../../core/models/ProduitAssurance';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produit-details',
  templateUrl: './produit-details.component.html',
  styleUrls: ['./produit-details.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class ProduitDetailsComponent implements OnInit {
  produit: ProduitAssurance | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produitService: ProduitAssuranceService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.loadProduit(id);
    }
  }

  loadProduit(id: number): void {
    this.produitService.getById(id).subscribe(
      (data) => {
        this.produit = data;
        this.loading = false;
      },
      (error) => {
        console.error('Erreur lors du chargement des détails du produit:', error);
        this.loading = false;
      }
    );
  }

  editProduit(): void {
    if (this.produit) {
      this.router.navigate(['/admin/dashboard/insurance/produits/edit', this.produit.idProductAssurance]);
    }
  }

  goBack(): void {
    this.router.navigate(['/admin/dashboard/insurance/produits']);
  }
} 