import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent implements OnInit {
  signupForm: FormGroup;
  selectedAccountType: 'client' | 'worker' = 'client';
  logoPath = '/assets/logo_ForsaFin.PNG';
  isLoading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      phone: ['', [Validators.required, Validators.pattern('^\\+216\\d{8}$')]],
      cin: ['', [Validators.required]],
      address: ['', [Validators.required]],
      birthDate: ['', [Validators.required]]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  ngOnInit(): void {
  }

  selectAccountType(type: 'client' | 'worker') {
    this.selectedAccountType = type;
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value
      ? null : { mismatch: true };
  }

  onSubmit() {
    if (this.signupForm.valid) {
      this.isLoading = true;
      this.error = null;
      
      const userData = {
        ...this.signupForm.value,
        accountType: this.selectedAccountType
      };
      
      // Remove confirmPassword as it's not needed in the backend
      delete userData.confirmPassword;
      
      console.log('Form submitted:', userData);
      
      this.authService.signup(userData).subscribe({
        next: (response) => {
          console.log('Signup successful:', response);
          this.isLoading = false;
          // Redirect to login page after successful signup
          this.router.navigate(['/login'], { 
            queryParams: { registered: 'success' }
          });
        },
        error: (err) => {
          console.error('Signup error:', err);
          this.isLoading = false;
          this.error = err.message || 'An error occurred during registration. Please try again.';
        }
      });
    }
  }
} 