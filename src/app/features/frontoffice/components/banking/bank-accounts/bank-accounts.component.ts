import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { BankAccountService } from '../../../../../core/services/bankAccount.service';
import { BankAccountModel } from '../../../../../core/models/bank-account.model';
import { Router } from '@angular/router';
import { AuthService } from '../../../../../core/services/auth.service';

@Component({
  selector: 'app-bank-accounts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bank-accounts.component.html'
})
export class BankAccountsComponent implements OnInit {
  isDarkMode = localStorage.getItem('darkMode') === 'true';
  accounts: BankAccountModel[] = [];
  selectedAccount: BankAccountModel | null = null;
  loading = true;
  error = false;
  errorMessage = 'Unable to load account data. Please try again later.';

  constructor(
    private bankAccountService: BankAccountService,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadAccountData();
  }

  loadAccountData(): void {
    // Get the current user ID from the auth service
    let userId = this.authService.getUserId();
    
    // Fallback to default user ID for development/testing
    if (!userId) {
      console.warn('Could not get user ID from token, using fallback ID');
      userId = 3; // Fallback ID for development
    }
    
    this.loading = true;
    this.error = false;
    
    this.bankAccountService.getUserBankAccount(userId).subscribe({
      next: (data) => {
        this.accounts = data;
        // Set the first account as selected by default if available
        if (this.accounts && this.accounts.length > 0) {
          this.selectedAccount = this.accounts[0];
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching bank accounts:', err);
        this.error = true;
        this.loading = false;
        this.errorMessage = err.message || 'Failed to load account data';
      }
    });
  }

  selectAccount(account: BankAccountModel): void {
    this.selectedAccount = account;
  }

  changePassword(): void {
    if (this.selectedAccount) {
      this.router.navigate(['/profile/change-bank-account-pwd']);
    }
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
