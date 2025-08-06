import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardInvestmentComponent } from './dashboard-investment.component';

describe('DashboardInvestmentComponent', () => {
  let component: DashboardInvestmentComponent;
  let fixture: ComponentFixture<DashboardInvestmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardInvestmentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardInvestmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
