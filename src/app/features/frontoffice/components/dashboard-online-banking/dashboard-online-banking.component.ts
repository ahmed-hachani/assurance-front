import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../../../shared/navbar/navbar.component';
import { FooterComponent } from '../../../../shared/footer/footer/footer.component';

@Component({
  selector: 'app-dashboard-online-banking',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent],
  templateUrl: './dashboard-online-banking.component.html',
  styleUrls: ['./dashboard-online-banking.component.css']
})
export class DashboardOnlineBankingComponent {
  
  getStarted(): void {
    console.log('Starting online banking signup process');
    // Navigation or modal logic would go here
  }
  
  exploreBanking(): void {
    console.log('Exploring banking features');
    // Navigation logic would go here
  }
}
