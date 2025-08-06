import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListActiveCreditsComponent } from './list-active-credits.component';

describe('ListActiveCreditsComponent', () => {
  let component: ListActiveCreditsComponent;
  let fixture: ComponentFixture<ListActiveCreditsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListActiveCreditsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListActiveCreditsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
