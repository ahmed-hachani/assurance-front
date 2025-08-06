import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BankAccountService } from '../../../../../core/services/bankAccount.service';
import { AuthService } from '../../../../../core/services/auth.service';
import { BankAccountModel } from '../../../../../core/models/bank-account.model';
import { AccountType } from '../../../../../core/models/account-type.enum';

@Component({
  selector: 'app-create-bank-account',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-bank-account.component.html',
  styleUrl: './create-bank-account.component.css'
})
export class CreateBankAccountComponent implements OnInit {

  isDarkMode = localStorage.getItem('darkMode') === 'true';
  
  accountTypes: string[] = [AccountType.CHECKING, AccountType.SAVINGS, AccountType.BUSINESS];
  selectedType: string | null = null;
  selectedCurrency: string = 'TND';
  password: string = '';
  confirmPassword: string = '';


  // UI states
  loading: boolean = false;
  error: boolean = false;
  success: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private bankAccountService: BankAccountService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Initialize component
  }


  selectAccountType(type: string): void {
    this.selectedType = type;
  }


  createAccount(): void {
 
    if (!this.selectedType || !this.password || this.password !== this.confirmPassword) {
      this.error = true;
      this.errorMessage = 'Please check your form inputs and try again.';
      return;
    }

    console.log('Selected account type:', this.selectedType);
    
    this.loading = true;
    this.error = false;

    // to get user id from auth service
    let userId = this.authService.getUserId();
    
    // Ensure we're sending a valid account type string
    const accountTypeValue = this.selectedType.toString();
    console.log('Account type (string):', accountTypeValue);
  
    // Prepare request data
    const accountData: BankAccountModel = {
      pwd_BankAccount: this.password,
      accountType: this.selectedType as AccountType,
      user: { idUser: userId as number }
    };
    
    console.log('Final account data:', JSON.stringify(accountData));

    // Use the service to create account
    this.bankAccountService.createAccount(accountData).subscribe({
      next: (response: any) => {
        this.loading = false;
        this.success = true;
        this.successMessage = 'Your bank account has been created successfully!';
        console.log('Account created:', response);
      },
      error: (err: any) => {
        this.loading = false;
        this.error = true;
        this.errorMessage = err.error?.message || 'Failed to create bank account. Please try again.';
        console.error('Error creating account:', err);
      }
    });
  }

  
  reloadPage(): void {
    this.router.navigate(['/dashboard-client']);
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
