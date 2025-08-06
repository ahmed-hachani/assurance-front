import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { UserRole } from '../enums/roles.enum';
import { RouterModule, Router } from '@angular/router';
interface LoginResponse {
  token: string;  // This will contain the 2FA message or JWT token
  roles: UserRole[];  // Updated to handle multiple roles
}

interface LoginRequest {
  email: string;
  password: string;
}

interface SignupRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  cin: string;
  address: string;
  birthDate: string;
  accountType: 'client' | 'worker';
}

interface VerifyTwoFactorRequest {
  email: string;
  code: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8888/authentification';
  private tempEmail: string | null = null;
  private twoFactorRequired = new BehaviorSubject<boolean>(false);
  private userRoles = new BehaviorSubject<UserRole[]>([]);
  
  twoFactorRequired$ = this.twoFactorRequired.asObservable();
  userRoles$ = this.userRoles.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    // Initialize user roles from localStorage if available
    const storedRoles = localStorage.getItem('userRoles');
    if (storedRoles) {
      this.userRoles.next(JSON.parse(storedRoles));
    }
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    console.log('Attempting login with:', credentials);
    console.log('API URL:', `${this.apiUrl}/login`);

    const headers = new HttpHeaders()
      .set('Content-Type', 'application/json')
      .set('Accept', '*/*');

    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials, { headers })
      .pipe(
        tap(response => {
          console.log('Login response:', response);
          
          if (response.roles) {
            this.setUserRoles(response.roles);
          } else {
            // If no roles provided, set default USER role
            this.setUserRoles([UserRole.USER]);
          }
          
          if (response.token.includes('2FA')) {
            this.tempEmail = credentials.email;
            localStorage.setItem('userEmail', credentials.email); // Store email
            this.twoFactorRequired.next(true);
          }
        }),
        catchError(this.handleError)
      );
  }

  signup(userData: SignupRequest): Observable<any> {
    console.log('Attempting signup with:', userData);
    console.log('API URL:', `${this.apiUrl}//signup`);

    const headers = new HttpHeaders()
      .set('Content-Type', 'application/json')
      .set('Accept', '*/*');

    return this.http.post<any>(`${this.apiUrl}/signup`, userData, { headers })
      .pipe(
        tap(response => {
          console.log('Signup response:', response);
          // Assuming successful signup returns some data
          // You might want to auto-login or redirect to login page
        }),
        catchError(this.handleError)
      );
  }

  verifyTwoFactor(code: string): Observable<LoginResponse> {
    if (!this.tempEmail) {
      return throwError(() => new Error('No email found for 2FA verification'));
    }

    return this.http.get<LoginResponse>(`${this.apiUrl}/F2A`, {
      params: { token: code }
    }).pipe(
        tap(response => {
          console.log('2FA verification full response:', JSON.stringify(response, null, 2));
          if (response.token) {
            console.log('JWT Token received:', response.token);
            localStorage.setItem('token', response.token);
            
            // Store user roles if they're in the response (backend might send them)
            if (response.roles) {
              this.setUserRoles(response.roles);
            }
            
            this.twoFactorRequired.next(false);
            this.tempEmail = null;
          }
        }),
        catchError(this.handleError)
      );
  }

  private handleError(error: HttpErrorResponse) {
    console.error('Full error object:', error);
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      console.error('Client error details:', {
        message: error.error.message,
        type: 'Client-side error'
      });
      return throwError(() => new Error('An error occurred. Please try again later.'));
    } else {
      // Backend error
      console.error('Server error details:', {
        status: error.status,
        statusText: error.statusText,
        url: error.url,
        error: error.error
      });
      
      if (error.status === 0) {
        // This typically means CORS or network connectivity issues
        console.error('Network error details:', {
          type: 'Network Error',
          message: 'Unable to connect to the server',
          url: error.url
        });
        return throwError(() => new Error('Unable to connect to the server. Please ensure the backend server is running and accessible.'));
      }
      
      if (error.status === 404) {
        return throwError(() => new Error('Service not found. Please check the API endpoint.'));
      }
      
      return throwError(() => new Error(error.error?.message || `Server error: ${error.status}`));
    }
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('userRoles');
    localStorage.removeItem('userEmail'); // Clear email on logout
    this.twoFactorRequired.next(false);
    this.userRoles.next([]);
    this.tempEmail = null;
    this.router.navigate(['/dashboard']);
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('token');
    const twoFactorRequired = this.twoFactorRequired.value;
    console.log('Checking login status:', {
      hasToken: !!token,
      twoFactorRequired: twoFactorRequired,
      token: token
    });
    return !!token && !twoFactorRequired;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isTwoFactorRequired(): boolean {
    return this.twoFactorRequired.value;
  }
  
  getUserRoles(): UserRole[] {
    return this.userRoles.value;
  }
  
  setUserRoles(roles: UserRole[]): void {
    localStorage.setItem('userRoles', JSON.stringify(roles));
    this.userRoles.next(roles);
    console.log(`User roles set to:`, roles);
  }
  
  // Role check methods
  hasRole(role: UserRole): boolean {
    return this.getUserRoles().includes(role);
  }
  
  isAdmin(): boolean {
    return this.hasRole(UserRole.ADMIN);
  }
  
  isBorrower(): boolean {
    return this.hasRole(UserRole.BORROWER);
  }
  
  isInvestor(): boolean {
    return this.hasRole(UserRole.INVESTOR);
  }
  
  isInsured(): boolean {
    return this.hasRole(UserRole.INSURED);
  }
  
  isGuarantor(): boolean {
    return this.hasRole(UserRole.GUARANTOR);
  }
  
  isUser(): boolean {
    return this.hasRole(UserRole.USER);
  }

  getUserEmail(): string | null {
    return this.tempEmail || localStorage.getItem('userEmail');
  }

  /**
   * Get the current user's ID from the JWT token
   * @returns The user ID or null if not available
   */
  getUserId(): number | null {
    const token = this.getToken();
    if (!token) {
      console.warn('No token found in localStorage');
      return null;
    }
    
    try {
      // Decode the JWT token (format: header.payload.signature)
      const tokenParts = token.split('.');
      if (tokenParts.length !== 3) {
        console.warn('Invalid JWT token format - does not have 3 parts');
        return null;
      }
      
      // Decode the payload part (index 1)
      const encodedPayload = tokenParts[1];
      
      // Base64 decode and parse
      const decodedPayload = atob(encodedPayload);
      const payload = JSON.parse(decodedPayload);
      console.log('Token payload (parsed):', payload);
      
      // Look for various ID fields in the token
      let userId = null;
      
      // Common JWT ID fields
      if (payload.sub && !isNaN(Number(payload.sub))) {
        userId = Number(payload.sub);
      } else if (payload.id && !isNaN(Number(payload.id))) {
        userId = Number(payload.id);
      } else if (payload.userId && !isNaN(Number(payload.userId))) {
        userId = Number(payload.userId);
      } else if (payload.user_id && !isNaN(Number(payload.user_id))) {
        userId = Number(payload.user_id);
      }
      
      // If we couldn't find a numeric ID, check if there's an email that might need backend resolution
      if (!userId) {
        // If we have an email but no ID, we'll need to use our fallback
        if (payload.sub && typeof payload.sub === 'string' && payload.sub.includes('@')) {
          console.warn('Found email instead of ID in token. Backend expects numeric ID.');
          return null; // Will trigger fallback in components
        }
        
        console.warn('No valid numeric user ID found in token payload. Available fields:', Object.keys(payload));
      } else {
        console.log('Found user ID in token:', userId);
      }
      
      return userId;
    } catch (error) {
      console.error('Error decoding JWT token:', error);
      return null;
    }
  }
} 