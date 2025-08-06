import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  logoPath = '/assets/logo_ForsaFin.PNG';
  isLoading = false;
  error: string | null = null;
  show2FA = false;
  code2FA = '';
  loading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    console.log('Logo path:', this.logoPath);
  }

  handleImageError(event: any) {
    console.error('Error loading image:', event);
    console.error('Failed to load image from path:', this.logoPath);
    event.target.style.display = 'none';
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.loading = true;
      this.errorMessage = '';

      this.authService.login(this.loginForm.value).subscribe({
        next: (response) => {
          if (response.token.includes('2FA')) {
            // Store return URL before going to 2FA
            const returnUrl = localStorage.getItem('returnUrl');
            if (returnUrl) {
              localStorage.setItem('postLoginReturnUrl', returnUrl);
            }
            // Navigate to 2FA page
            this.router.navigate(['/two-factor']);
          } else {
            this.handleSuccessfulLogin();
          }
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = error.message;
        }
      });
    }
  }

  verify2FA() {
    if (this.code2FA) {
      this.loading = true;
      this.errorMessage = '';

      this.authService.verifyTwoFactor(this.code2FA).subscribe({
        next: () => {
          this.handleSuccessfulLogin();
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = error.message;
        }
      });
    }
  }

  private handleSuccessfulLogin() {
    this.loading = false;
    // Get the stored return URL
    const returnUrl = localStorage.getItem('returnUrl') || localStorage.getItem('postLoginReturnUrl');
    // Clean up
    localStorage.removeItem('returnUrl');
    localStorage.removeItem('postLoginReturnUrl');
    
    if (returnUrl) {
      this.router.navigateByUrl(returnUrl);
    } else {
      // Default navigation based on user role
      if (this.authService.isAdmin()) {
        this.router.navigate(['/dashboard']);
      } else {
        this.router.navigate(['/dashboard-client']);
      }
    }
  }
}
