import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { NavbarComponent } from '../../../../../shared/navbar/navbar.component';
import { FooterComponent } from "../../../../../shared/footer/footer/footer.component";
import { AuthService } from '../../../../../core/services/auth.service';
import { redirectionInterceptor } from '../../../../../core/interceptors/redirection.interceptor';

@Component({
  selector: 'app-dashboard-credit',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NavbarComponent,
    FooterComponent
  ],
  templateUrl: './dashboard-credit.component.html',
  styleUrl: './dashboard-credit.component.css'
})
export class DashboardCreditComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    
  }

  startApplication(): void {
    this.router.navigate(['/login']);
  }


}
