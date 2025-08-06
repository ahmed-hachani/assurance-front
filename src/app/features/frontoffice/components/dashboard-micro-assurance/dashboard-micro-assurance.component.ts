import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from "../../../../shared/navbar/navbar.component";
import { FooterComponent } from "../../../../shared/footer/footer/footer.component";

@Component({
  selector: 'app-dashboard-micro-assurance',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent],
  templateUrl: './dashboard-micro-assurance.component.html',
  styleUrls: ['./dashboard-micro-assurance.component.css']
})
export class DashboardMicroAssuranceComponent implements OnInit, AfterViewInit {

  constructor() { }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.initCounters();
  }

  private initCounters(): void {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    
    counters.forEach(counter => {
      const dataTarget = counter.getAttribute('data-target');
      if (!dataTarget) return; // Skip if no data-target attribute
      
      const target = +dataTarget;
      const increment = target / speed;
      
      const updateCount = () => {
        const count = +counter.innerHTML;
        if (count < target) {
          counter.innerHTML = Math.ceil(count + increment).toString();
          setTimeout(updateCount, 1);
        } else {
          counter.innerHTML = target.toString();
        }
      };
      
      updateCount();
    });
  }
}
