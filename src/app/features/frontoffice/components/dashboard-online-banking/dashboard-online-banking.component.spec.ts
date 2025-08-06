import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardOnlineBankingComponent } from './dashboard-online-banking.component';

describe('DashboardOnlineBankingComponent', () => {
  let component: DashboardOnlineBankingComponent;
  let fixture: ComponentFixture<DashboardOnlineBankingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardOnlineBankingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardOnlineBankingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
