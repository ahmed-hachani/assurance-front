import { Component, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ThemeService } from '../../core/services/theme.service';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavbarComponent {
  
  constructor(
    public themeService: ThemeService,
    private cdr: ChangeDetectorRef
  ) {}

  toggleTheme(): void {
    this.themeService.toggleTheme();
    
    // Force change detection after toggle
    this.themeService.isDarkTheme$.pipe(take(1)).subscribe(() => {
      this.cdr.markForCheck();
      console.log('NavBar: Theme toggle detected and view updated');
    });
  }
}
