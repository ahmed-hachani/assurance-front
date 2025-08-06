import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../../../shared/navbar/navbar.component';
import { FooterComponent } from '../../../../shared/footer/footer/footer.component';

@Component({
  selector: 'app-dashboard-payments',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent],
  templateUrl: './dashboard-payments.component.html',
  styleUrls: ['./dashboard-payments.component.css']
})
export class DashboardPaymentsComponent {
  
  startRecharge() {
    console.log('Starting the recharge process');
    // This would typically navigate to a recharge form or open a modal
  }

  learnMore() {
    console.log('Navigating to learn more about rural banking options');
    // This would navigate to a more detailed information page
  }
}
