import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-profile-page',
  imports: [CommonModule],
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.css'
})
export class ProfilePageComponent {
    isDarkMode = localStorage.getItem('darkMode') === 'true';

    // Basculer entre le thème clair et sombre
    toggleTheme() {
      this.isDarkMode = !this.isDarkMode;
      
      if (this.isDarkMode) {
        // Mode sombre
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
        localStorage.setItem('darkMode', 'true');
        // Forcer l'application à reconnaître le changement
        document.documentElement.setAttribute('data-theme', 'dark');
        console.log('Theme switched to dark mode');
      } else {
        // Mode clair
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
        localStorage.setItem('darkMode', 'false');
        // Forcer l'application à reconnaître le changement
        document.documentElement.setAttribute('data-theme', 'light');
        console.log('Theme switched to light mode');
      }
      
      // Forcer un rafraîchissement du DOM
      setTimeout(() => {
        const event = new Event('themeChanged');
        window.dispatchEvent(event);
      }, 0);
    }
}
