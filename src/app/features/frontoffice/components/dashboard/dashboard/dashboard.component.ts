import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../../../core/services/auth.service';
import { NavbarComponent } from '../../../../../shared/navbar/navbar.component';
import { FooterComponent } from "../../../../../shared/footer/footer/footer.component";

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class ClientDashboardComponent implements OnInit {
  isMobileMenuOpen = false;
  userName: string = '';
  clientRating: number = 4.8;
  reviewCount: number = 2500;
  projectsCount: number = 20;
  yearsExperience: number = 2;
  
  constructor(private authService: AuthService) {}

  ngOnInit() {
    // Initialize user data
    this.loadUserData();
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  private loadUserData() {
    // TODO: Load actual user data from AuthService
    console.log('Loading user data...');
  }

  startInvesting() {
    console.log('Starting investment process...');
    // Add investment logic here
  }

  downloadApp(platform: 'ios' | 'android') {
    console.log(`Downloading app for ${platform}...`);
    // Add download logic here
  }

  subscribeNewsletter(email: string) {
    console.log('Subscribing to newsletter:', email);
    // Add newsletter subscription logic
  }
}
