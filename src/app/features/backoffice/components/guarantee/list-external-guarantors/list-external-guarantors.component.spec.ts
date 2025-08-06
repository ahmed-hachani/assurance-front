import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListExternalGuarantorsComponent } from './list-external-guarantors.component';

describe('ListExternalGuarantorsComponent', () => {
  let component: ListExternalGuarantorsComponent;
  let fixture: ComponentFixture<ListExternalGuarantorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListExternalGuarantorsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListExternalGuarantorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
