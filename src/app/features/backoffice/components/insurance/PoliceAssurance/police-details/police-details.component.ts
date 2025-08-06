import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PoliceAssuranceService } from '../../../../../../../app/core/services/police-assurance.service';
import { PoliceAssurance } from '../../../../../../../app/core/models/PoliceAssurance';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-police-details',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule,],
  templateUrl: './police-details.component.html',
  styleUrls: ['./police-details.component.css']
})
export class PoliceDetailsComponent implements OnInit {
  policeAssurance: PoliceAssurance | null = null;
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private policeAssuranceService: PoliceAssuranceService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.loadPoliceAssurance(id);
    }
  }

  loadPoliceAssurance(id: number): void {
    this.isLoading = true;
    this.policeAssuranceService.getById(id).subscribe(
      data => {
        this.policeAssurance = data;
        this.isLoading = false;
      },
      error => {
        console.error('Error loading police assurance:', error);
        this.isLoading = false;
      }
    );
  }

  editPoliceAssurance(): void {
    if (this.policeAssurance) {
      this.router.navigate(['/police-assurance', this.policeAssurance.idPoliceAssurance, 'edit']);
    }
  }

  goBack(): void {
    this.router.navigate(['/police-assurance']);
  }
}
