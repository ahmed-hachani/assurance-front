import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private isDarkThemeSubject = new BehaviorSubject<boolean>(false);
  isDarkTheme$ = this.isDarkThemeSubject.asObservable();

  constructor() {
    this.loadTheme();
  }

  toggleTheme(): void {
    const isDark = !this.isDarkThemeSubject.value;
    this.isDarkThemeSubject.next(isDark);
    localStorage.setItem('darkMode', isDark ? 'true' : 'false');
    this.applyTheme(isDark);
    console.log('Theme toggled:', isDark ? 'dark' : 'light'); // Debug log
  }

  private loadTheme(): void {
    // Check local storage or use system preference as default
    const storedTheme = localStorage.getItem('darkMode');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Use stored preference, otherwise use system preference
    const isDark = storedTheme ? storedTheme === 'true' : prefersDark;
    
    console.log('Initial theme:', isDark ? 'dark' : 'light'); // Debug log
    this.isDarkThemeSubject.next(isDark);
    this.applyTheme(isDark);
  }

  private applyTheme(isDark: boolean): void {
    // Apply dark class to the document element for Tailwind dark mode
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }
} 