import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListGuaranteesComponent } from './list-guarantees.component';

describe('ListGuaranteesComponent', () => {
  let component: ListGuaranteesComponent;
  let fixture: ComponentFixture<ListGuaranteesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListGuaranteesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListGuaranteesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
