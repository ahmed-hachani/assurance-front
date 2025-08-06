import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-two-factor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './two-factor.component.html',
  styleUrls: ['./two-factor.component.css']
})
export class TwoFactorComponent {
  verificationForm: FormGroup;
  isLoading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.verificationForm = this.fb.group({
      code: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]]
    });

    // Redirect if 2FA is not required
    if (!this.authService.isTwoFactorRequired()) {
      this.router.navigate(['/login']);
    }
  }

  onSubmit() {
    if (this.verificationForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.error = '';

    this.authService.verifyTwoFactor(this.verificationForm.get('code')?.value).subscribe({
      next: () => {
        this.isLoading = false;
        // Check if user is admin
        if (this.authService.getUserEmail() === 'admin.admin@gmail.com') {
          this.router.navigate(['/admin/dashboard']);
        } else {
          // Get return URL from local storage or default to client dashboard
          const returnUrl = localStorage.getItem('returnUrl') || '/dashboard-client';
          localStorage.removeItem('returnUrl'); // Clean up
          this.router.navigate([returnUrl]);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.error = error.error?.message || 'Invalid verification code';
      }
    });
  }
} 