import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-change-bank-account-pwd',
  templateUrl: './change-bank-account-pwd.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class ChangeBankAccountPwdComponent {
  @ViewChild('passwordForm') passwordForm!: NgForm;
  
  currentPassword: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
  
  showCurrentPassword: boolean = false;
  showNewPassword: boolean = false;
  showConfirmPassword: boolean = false;

  passwordStrength: 'weak' | 'medium' | 'strong' | null = null;
  passwordMismatch: boolean = false;

  toggleCurrentPasswordVisibility() {
    this.showCurrentPassword = !this.showCurrentPassword;
  }

  toggleNewPasswordVisibility() {
    this.showNewPassword = !this.showNewPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  passwordsMatch(): boolean {
    return this.newPassword === this.confirmPassword;
  }

  checkPasswordStrength() {
    const password = this.newPassword;
    
    if (!password) {
      this.passwordStrength = null;
      return;
    }

    // Initialize score
    let score = 0;

    // Length check
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;

    // Character type checks
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    // Determine strength based on score
    if (score < 3) {
      this.passwordStrength = 'weak';
    } else if (score < 5) {
      this.passwordStrength = 'medium';
    } else {
      this.passwordStrength = 'strong';
    }

    // Check if passwords match
    this.checkPasswordMatch();
  }

  checkPasswordMatch() {
    this.passwordMismatch = this.newPassword !== this.confirmPassword;
  }

  getPasswordStrengthText(): string {
    switch (this.passwordStrength) {
      case 'weak':
        return 'Weak - Please use a stronger password';
      case 'medium':
        return 'Medium - Good, but could be stronger';
      case 'strong':
        return 'Strong - Excellent password!';
      default:
        return 'Enter a password';
    }
  }

  onSubmit() {
    if (this.passwordForm.valid && !this.passwordMismatch) {
      // TODO: Implement password change logic here
      console.log('Password change submitted');
    }
  }
}
