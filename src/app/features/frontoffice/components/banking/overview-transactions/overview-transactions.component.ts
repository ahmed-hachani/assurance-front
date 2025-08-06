import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../../../../../core/services/transaction.service';
import { BankAccountService } from '../../../../../core/services/bankAccount.service';
import { TransactionBank } from '../../../../../core/models/transaction-bank.model';
import { BankAccountModel } from '../../../../../core/models/bank-account.model';
import { AuthService } from '../../../../../core/services/auth.service';

@Component({
  selector: 'app-overview-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './overview-transactions.component.html'
})
export class OverviewTransactionsComponent implements OnInit {
  isDarkMode = localStorage.getItem('darkMode') === 'true';
  // Data properties
  transactions: TransactionBank[] = [];
  filteredTransactions: TransactionBank[] = [];
  accounts: BankAccountModel[] = [];
  selectedAccountId: number | null = null;
  currentFilter: string = 'ALL';
  
  // UI state
  loading: boolean = true;
  error: boolean = false;
  errorMessage: string = 'Failed to load transaction data';

  constructor(
    private transactionService: TransactionService,
    private bankAccountService: BankAccountService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadAccounts();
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
    this.error = false;

    this.bankAccountService.getUserBankAccount(userId).subscribe({
      next: (data) => {
        this.accounts = data;
        if (this.accounts && this.accounts.length > 0) {
          this.selectedAccountId = this.accounts[0].idBAnckAccount || null;
          this.loadTransactions();
        } else {
          this.loading = false;
        }
      },
      error: (err) => {
        console.error('Error loading accounts', err);
        this.error = true;
        this.errorMessage = 'Failed to load account data';
        this.loading = false;
      }
    });
  }

  loadTransactions(): void {
    if (!this.selectedAccountId) {
      this.loading = false;
      return;
    }

    this.loading = true;
    this.error = false;

    this.transactionService.getAccountTransactions(this.selectedAccountId).subscribe({
      next: (data) => {
        this.transactions = data;
        this.filterTransactions(this.currentFilter);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading transactions', err);
        this.error = true;
        this.errorMessage = 'Failed to load transaction data';
        this.loading = false;
      }
    });
  }

  filterTransactions(type: string): void {
    this.currentFilter = type;
    
    if (type === 'ALL') {
      this.filteredTransactions = [...this.transactions];
    } else {
      this.filteredTransactions = this.transactions.filter(t => 
        t.typeTransaction === type
      );
    }

    // Sort by date, newest first
    this.filteredTransactions.sort((a, b) => {
      const dateA = a.dateTransaction ? new Date(a.dateTransaction).getTime() : 0;
      const dateB = b.dateTransaction ? new Date(b.dateTransaction).getTime() : 0;
      return dateB - dateA;
    });
  }

  onAccountChange(): void {
    this.loadTransactions();
  }


  getTransactionTitle(transaction: TransactionBank): string {
    switch(transaction.typeTransaction) {
      case 'DEPOT':
        return 'Deposit to Account';
      case 'RETRAIT':
        return 'Withdrawal from Account';
      case 'VIREMENT':
        return 'Transfer Between Accounts';
      case 'REMBOURSEMENT':
        return 'Repayment to Account';
      default:
        return 'Transaction';
    }
  }

  getTransactionPrefix(transaction: TransactionBank): string {
    switch(transaction.typeTransaction) {
      case 'DEPOT':
        return '+';
      case 'RETRAIT':
        return '-';
      case 'REMBOURSEMENT':
        return '+';
      case 'VIREMENT':
        // If the current account is the source, it's negative
        if (transaction.compteSource?.idBAnckAccount === this.selectedAccountId) {
          return '-';
        } else {
          return '+';
        }
      default:
        return '';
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
