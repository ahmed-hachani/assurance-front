import { Component, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { NavbarClientComponent } from '../../../../../shared/sidebar-client/navbar-client.component';
import { trigger, transition, style, animate } from '@angular/animations';
import { AuthService } from '../../../../../core/services/auth.service';

@Component({
  selector: 'app-dashboard-client',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarClientComponent],
  templateUrl: './dashboard-client.component.html',
  styleUrls: ['./dashboard-client.component.css'],
  animations: [
    trigger('dropdownAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-10px)' }),
        animate('200ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' }))
      ])
    ])
  ]
})
export class DashboardClientComponent {
  // la gestion du theme clair/sombre
  isDarkMode = false;

  isSidebarExpanded = false;
  isOpen = false;

  constructor(
    public router: Router,
    private authService: AuthService,
    private renderer: Renderer2
  ) {
    this.initializeTheme();
  }

  // Initialiser le thème au démarrage
  private initializeTheme() {
    // Vérifier si un thème a déjà été sauvegardé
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
      // pour forcer l'application à reconnaître le changement
      document.documentElement.setAttribute('data-theme', 'dark');
      console.log('Theme switched to dark mode');
    } else {
      // mode clair
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      localStorage.setItem('darkMode', 'false');
      // pour forcer l'application à reconnaître le changement
      document.documentElement.setAttribute('data-theme', 'light');
      console.log('Theme switched to light mode');
    }
    
    // pour forcer un rafraîchissement du DOM
    setTimeout(() => {
      const event = new Event('themeChanged');
      window.dispatchEvent(event);
    }, 0);
  }

  onSidebarExpanded(event: any) {
    this.isSidebarExpanded = event.expanded || event;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/dashboard']);
  }
}
