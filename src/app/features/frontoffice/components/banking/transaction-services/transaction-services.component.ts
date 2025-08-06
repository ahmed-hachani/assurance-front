import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BankAccountService } from '../../../../../core/services/bankAccount.service';
import { TransactionService } from '../../../../../core/services/transaction.service';
import { BankAccountModel } from '../../../../../core/models/bank-account.model';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../../core/services/auth.service';

interface TabItem {
  id: string;
  name: string;
  icon: string;
}

@Component({
  selector: 'app-transaction-services',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './transaction-services.component.html',
  styleUrl: './transaction-services.component.css'
})
export class TransactionServicesComponent implements OnInit {
  // Theme
  isDarkMode = localStorage.getItem('darkMode') === 'true';
  
  // Guide visibility
  showGuide = false;

  // User accounts
  accounts: BankAccountModel[] = [];
  selectedAccount: BankAccountModel | null = null;
  
  // Transaction form data
  amount: number = 0;
  password: string = '';
  description: string = '';
  destinationRib: string = '';
  
  // UI state
  loading: boolean = false;
  error: boolean = false;
  success: boolean = false;
  message: string = '';
  

  activeTab: string = 'transfer';
  tabs: TabItem[] = [
    {
      id: 'transfer',
      name: 'Transfer',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>'
    }
  ];

  constructor(
    private bankAccountService: BankAccountService,
    private transactionService: TransactionService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadAccounts();
  }

  toggleGuide(): void {
    this.showGuide = !this.showGuide;
  }

  loadAccounts(): void {
    // Get the current user ID from the auth service
    let userId = this.authService.getUserId();
    
    // Fallback to default user ID for development/testing
    if (!userId) {
      console.warn('Could not get user ID from token, using fallback ID');
      userId = 3; // Fallback ID for development
    }
    
    this.loading = true;
    this.bankAccountService.getUserBankAccount(userId).subscribe({
      next: (data) => {
        this.accounts = data;
        if (this.accounts && this.accounts.length > 0) {
          this.selectedAccount = this.accounts[0];
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading accounts', err);
        this.error = true;
        this.message = 'Failed to load your accounts. Please try again later.';
        this.loading = false;
      }
    });
  }

  selectAccount(account: BankAccountModel): void {
    this.selectedAccount = account;
  }

  makeTransfer(): void {
    if (!this.selectedAccount || !this.amount || !this.password || !this.destinationRib) {
      this.error = true;
      this.message = 'Please fill all required fields';
      return;
    }

    if (this.selectedAccount.balance! < this.amount) {
      this.error = true;
      this.message = 'Insufficient funds';
      return;
    }

    this.loading = true;
    this.transactionService.effectuerVirement(
      this.selectedAccount.rib!,
      this.password,
      this.destinationRib,
      this.amount
    ).subscribe({
      next: (response) => {
        this.success = true;
        this.message = 'Transfer successful';
        this.loading = false;
        this.resetForm();
        this.loadAccounts();
      },
      error: (err) => {
        console.error('Error making transfer', err);
        this.error = true;
        this.message = err?.error?.message || 'Failed to process transfer. Please try again.';
        this.loading = false;
      }
    });
  }

  resetForm(): void {
    this.amount = 0;
    this.password = '';
    this.description = '';
    this.destinationRib = '';
    this.error = false;
    this.success = false;
    this.message = '';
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
