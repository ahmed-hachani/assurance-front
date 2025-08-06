import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardMicroAssuranceComponent } from './dashboard-micro-assurance.component';

describe('DashboardMicroAssuranceComponent', () => {
  let component: DashboardMicroAssuranceComponent;
  let fixture: ComponentFixture<DashboardMicroAssuranceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardMicroAssuranceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardMicroAssuranceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
