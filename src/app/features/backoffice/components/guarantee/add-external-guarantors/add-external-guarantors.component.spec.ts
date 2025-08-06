import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddExternalGuarantorsComponent } from './add-external-guarantors.component';

describe('AddExternalGuarantorsComponent', () => {
  let component: AddExternalGuarantorsComponent;
  let fixture: ComponentFixture<AddExternalGuarantorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddExternalGuarantorsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddExternalGuarantorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
