import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { GuarantieService } from '../../../../../core/services/guarantie.service';
import { CreditModel } from '../../../../../core/models/credit-model';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../../../core/services/auth.service';
import { finalize } from 'rxjs/operators';
import { StatutCredit } from '../../../../../core/models/statut-credit.enum';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-list-active-credits',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list-active-credits.component.html',
  styleUrl: './list-active-credits.component.css'
})
export class ListActiveCreditsComponent implements OnInit {
  isDarkMode = localStorage.getItem('darkMode') === 'true';
  credits: CreditModel[] = [];
  loading = false;
  error: string | null = null;
  currentUserId: number | null = null;
  

  StatutCredit = StatutCredit;

  constructor(
    private guarantieService: GuarantieService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.getCurrentUser();
  }

  getCurrentUser(): void {
    
    try {
      
    } catch (error) {
      console.error('Error getting user from AuthService:', error);
    }
    
    
    if (!this.currentUserId) {
      this.currentUserId = parseInt(localStorage.getItem('userId') || '0', 10);
    }
    
   
    if (!this.currentUserId) {
      this.currentUserId = 3; 
      console.warn('Using test user ID. Replace with actual auth logic in production.');
    }
    
    if (this.currentUserId) {
      this.loadGuaranteedCredits();
    } else {
      this.error = 'User not authenticated';
    }
  }

  loadGuaranteedCredits(): void {
    if (!this.currentUserId) return;
    
    this.loading = true;
    this.error = null;
    
    this.guarantieService.getCreditsGuaranteedByUser(this.currentUserId)
      .pipe(
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (data) => {
          this.credits = data;
          console.log('Guaranteed credits loaded:', data);
        },
        error: (err: HttpErrorResponse) => {
          console.error('Error loading guaranteed credits:', err);
          
          if (err.status === 0) {
            this.error = 'Connection failed !';
          } else {
            this.error = `Failed to load credits: ${err.status} ${err.statusText}. ${err.message}`;
          }
        }
      });
  }

  
  downloadGuaranteePDF(creditId: number | undefined): void {
    if (creditId) {
      this.guarantieService.downloadAndSaveGarantiePDF(creditId);
    } else {
      console.error('Cannot download PDF: Credit ID is undefined');
    }
  }

 
  retryLoading(): void {
    this.loadGuaranteedCredits();
  }

  // Toggle between light and dark theme
  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    
    if (this.isDarkMode) {
      // Dark mode
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      localStorage.setItem('darkMode', 'true');
      // Force the application to recognize the change
      document.documentElement.setAttribute('data-theme', 'dark');
      console.log('Theme switched to dark mode');
    } else {
      // Light mode
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      localStorage.setItem('darkMode', 'false');
      // Force the application to recognize the change
      document.documentElement.setAttribute('data-theme', 'light');
      console.log('Theme switched to light mode');
    }
    
    // Force a DOM refresh
    setTimeout(() => {
      const event = new Event('themeChanged');
      window.dispatchEvent(event);
    }, 0);
  }
}
