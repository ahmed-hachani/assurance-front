import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { SidebarComponent } from '../../../../shared/sidebar/sidebar.component';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent],
  templateUrl: './dashboard.component.html',
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background-color: #012A2B;
      color: white;
    }

    .dashboard-header {
      background-color: #023436;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 2rem;
    }

    .dashboard-title {
      color: #D9FF43;
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }

   

    .main-content {
      padding: 2rem;
    }
  `],
  animations: [
    trigger('dropdownAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.9)' }),
        animate('100ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ]),
      transition(':leave', [
        animate('100ms ease-in', style({ opacity: 0, transform: 'scale(0.9)' }))
      ])
    ])
  ]
})
export class DashboardComponent {

  // la gestion du theme clair/sombre
  isDarkMode = false;

  isSidebarExpanded = false;
  isOpen = false;

  logoPath = 'assets/images/logo.png';
  authService: any;
 

  constructor(public router: Router) {
    this.initializeTheme();
  }

  // Initialiser le theme au démarrage
  private initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    const darkMode = localStorage.getItem('darkMode');

    // Si l'un des deux indique un mode sombre, définir isDarkMode à true
    if (savedTheme === 'dark' || darkMode === 'true') {
      this.isDarkMode = true;
      document.documentElement.classList.add('dark');
    } else {
      this.isDarkMode = false;
      document.documentElement.classList.remove('dark');
    }

    console.log('Initial theme state:', this.isDarkMode ? 'dark' : 'light');
  }

  // Basculer entre le thème clair et sombre
  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    
    if (this.isDarkMode) {
      // mode sombre
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      // mode clair
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      localStorage.setItem('darkMode', 'false');
    }

    // pour forcer un rafraîchissement du DOM
    setTimeout(() => {
      const event = new Event('themeChanged');
      window.dispatchEvent(event);
    }, 0);
  }

  onSidebarExpanded(expanded: boolean) {
    this.isSidebarExpanded = expanded;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/dashboard']);
  }
} 
