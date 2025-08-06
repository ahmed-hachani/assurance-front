import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styles: [`
    .expanded-sidebar {
      transform: translateX(0);
      transition: transform 0.3s ease-in-out;
    }
    .expanded-sidebar.hidden {
      transform: translateX(-100%);
    }
  `]
})
export class SidebarComponent {

  @Output() sidebarExpanded = new EventEmitter<boolean>();
  isMobileMenuOpen = false;
  expandedSection: string | null = null;
  logoPath: string = 'assets/site_logo_white.svg';
  
 
  

  activeSection: string | null = 'dashboard'; // Default active section
  isSettingsOpen: boolean = false;

  constructor(
    public router: Router,
    private authService: AuthService
  ) {}

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    const sidebar = document.querySelector('aside');
    if (sidebar) {
      sidebar.classList.toggle('mobile-open');
    }
  }

  toggleSection(section: string, event: Event) {
    event.preventDefault();
    if (this.expandedSection === section) {
      this.expandedSection = null;
      this.sidebarExpanded.emit(false);
    } else {
      this.expandedSection = section;
      this.sidebarExpanded.emit(true);
    }
  }

  isExpanded(section: string): boolean {
    return this.expandedSection === section;
  }

  isActive(section: string): boolean {
    return this.expandedSection === section;
  }

  logout() {
    this.authService.logout();
  }
  
  
}
