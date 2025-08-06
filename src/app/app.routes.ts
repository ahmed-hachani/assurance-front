import { Routes } from '@angular/router';
import { DashboardClientComponent } from './features/frontoffice/components/dashboard-client-all-features/dashboard-client/dashboard-client.component';
import { ProfilePageComponent } from './features/frontoffice/components/profile/profile-page/profile-page.component';
import { ChangeBankAccountPwdComponent } from './features/frontoffice/components/profile/change-bank-account-pwd/change-bank-account-pwd.component';
import { BankAccountsComponent } from './features/frontoffice/components/banking/bank-accounts/bank-accounts.component';
import { OverviewTransactionsComponent } from './features/frontoffice/components/banking/overview-transactions/overview-transactions.component';
import { TransactionServicesComponent } from './features/frontoffice/components/banking/transaction-services/transaction-services.component';
import { CreateBankAccountComponent } from './features/frontoffice/components/banking/create-bank-account/create-bank-account.component';
import { ListActiveCreditsComponent } from './features/frontoffice/components/guarantee/list-active-credits/list-active-credits.component';
import { ProduitListComponent } from './features/backoffice/components/insurance/ProduitAssurance/produit-list/produit-list.component';
import { ProduitFormComponent } from './features/backoffice/components/insurance/ProduitAssurance/produit-form/produit-form.component';
import { ProduitDetailsComponent } from './features/backoffice/components/insurance/ProduitAssurance/produit-details/produit-details.component';
import { PaymentListComponent } from './features/backoffice/components/insurance/PaiementPoliceAssuranceService/paiement-police-assurance/payment-list/payment-list.component';
import { PaymentFormComponent } from './features/backoffice/components/insurance/PaiementPoliceAssuranceService/paiement-police-assurance/payment-form/payment-form.component';
import { PaymentDetailsComponent } from './features/backoffice/components/insurance/PaiementPoliceAssuranceService/paiement-police-assurance/payment-details/payment-details.component';
import { DashboardComponent } from './features/backoffice/components/dashboard/dashboard.component';
import { PoliceListComponent } from './features/backoffice/components/insurance/PoliceAssurance/police-list/police-list.component';
import { PoliceDetailsComponent } from './features/backoffice/components/insurance/PoliceAssurance/police-details/police-details.component';
import { PoliceFormComponent } from './features/backoffice/components/insurance/PoliceAssurance/police-form/police-form.component';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    loadComponent: () => import('./features/auth/components/signup/signup.component').then(m => m.SignupComponent)
  },
  {
    path: 'two-factor',
    loadComponent: () => import('./features/auth/components/two-factor/two-factor.component').then(m => m.TwoFactorComponent)
  },
  {
    path: 'dashboard-credit',
    loadComponent: () => import('./features/frontoffice/components/dashboard-Credit/dashboard-credit/dashboard-credit.component')
      .then(m => m.DashboardCreditComponent)
  },
  {
    path: 'dashboard-online-banking',
    loadComponent: () => import('./features/frontoffice/components/dashboard-online-banking/dashboard-online-banking.component')
      .then(m => m.DashboardOnlineBankingComponent)
  },
  {
    path: 'dashboard-payments',
    loadComponent: () => import('./features/frontoffice/components/dashboard-payments/dashboard-payments.component')
      .then(m => m.DashboardPaymentsComponent)
  },
  {
    path: 'dashboard-micro-insurance',
    loadComponent: () => import('./features/frontoffice/components/dashboard-micro-assurance/dashboard-micro-assurance.component')
      .then(m => m.DashboardMicroAssuranceComponent)
  },
  {
    path: 'dashboard-investment',
    loadComponent: () => import('./features/frontoffice/components/dashboard-investment/dashboard-investment.component')
      .then(m => m.DashboardInvestmentComponent)
  },
  {
    path: 'dashboard-micro-investment',
    loadComponent: () => import('./features/frontoffice/components/dashboard-investment/dashboard-investment.component')
      .then(m => m.DashboardInvestmentComponent)
  },

  {
    path: 'admin/dashboard',
    component: DashboardComponent,
    children: [
      {
        path: 'insurance/produits',
        component: ProduitListComponent
      },
      {
        path: 'insurance/produits/add',
        component: ProduitFormComponent
      },
      {
        path: 'insurance/produits/edit/:id',
        component: ProduitFormComponent
      },
      {
        path: 'insurance/produits/details/:id',
        component: ProduitDetailsComponent
      },
      {
        path: 'insurance/paiements',
        component: PaymentListComponent
      },
      {
        path: 'insurance/paiements/add',
        component: PaymentFormComponent
      },
      {
        path: 'insurance/paiements/edit/:id',
        component: PaymentFormComponent
      },
      {
        path: 'insurance/paiements/details/:id',
        component: PaymentDetailsComponent
      },
      {
        path: 'insurance/polices',
        component: PoliceListComponent
      },
      {
        path: 'insurance/polices/add',
        component: ProduitFormComponent
      },
      {
        path: 'insurance/polices/edit/:id',
        component: PoliceFormComponent
      },
      {
        path: 'insurance/polices/details/:id',
        component: PoliceDetailsComponent
      }

    ]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/frontoffice/components/dashboard/dashboard/dashboard.component')
      .then(m => m.ClientDashboardComponent)
  },
  {
    path: 'dashboard-client',
    component: DashboardClientComponent,
    children: [
      {
        path: 'profile',
        component: ProfilePageComponent
      },
      {
        path: 'change-bank-account-password',
        component: ChangeBankAccountPwdComponent
      },
      {
        path: 'bank-accounts',
        component: BankAccountsComponent
      },
      {
        path: 'bank-accounts-transactions',
        component: OverviewTransactionsComponent
      },
      {
        path: 'transactions-services',
        component: TransactionServicesComponent
      },
      {
        path: 'create-bank-account',
        component: CreateBankAccountComponent
      },
      {
        path: 'active-guaranted-credits',
        component: ListActiveCreditsComponent
      }
    ]
  },
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  }
];
