import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactionServicesComponent } from './transaction-services.component';

describe('TransactionServicesComponent', () => {
  let component: TransactionServicesComponent;
  let fixture: ComponentFixture<TransactionServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransactionServicesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransactionServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
