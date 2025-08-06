import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListGuaranteeRequestsComponent } from './list-guarantee-requests.component';

describe('ListGuaranteeRequestsComponent', () => {
  let component: ListGuaranteeRequestsComponent;
  let fixture: ComponentFixture<ListGuaranteeRequestsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListGuaranteeRequestsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListGuaranteeRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
