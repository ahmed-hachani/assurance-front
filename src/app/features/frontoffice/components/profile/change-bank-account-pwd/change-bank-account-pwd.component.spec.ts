import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangeBankAccountPwdComponent } from './change-bank-account-pwd.component';

describe('ChangeBankAccountPwdComponent', () => {
  let component: ChangeBankAccountPwdComponent;
  let fixture: ComponentFixture<ChangeBankAccountPwdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChangeBankAccountPwdComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChangeBankAccountPwdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
