import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FooterComponent } from '../../../../shared/footer/footer/footer.component';
import { NavbarComponent } from '../../../../shared/navbar/navbar.component';

@Component({
  selector: 'app-dashboard-investment',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent],
  templateUrl: './dashboard-investment.component.html',
  styleUrl: './dashboard-investment.component.css'
})
export class DashboardInvestmentComponent {
  
  /**
   * Handles the action when user clicks on "Start investing now" button
   */
  startInvesting(): void {
    // Navigate to investment platform or show a modal
    console.log('Starting the investment process');
    // You can add router navigation here
    // this.router.navigate(['/investment/platform']);
  }
  
  /**
   * Handles the action when user clicks on "View All Cryptocurrencies" button
   */
  viewAllCryptos(): void {
    // Navigate to the full cryptocurrency list page
    console.log('Viewing all cryptocurrencies');
    // You can add router navigation here
    // this.router.navigate(['/investment/cryptos']);
  }
}
