import { BankAccountModel } from './bank-account.model';
import { RoleModel } from './role.model';

export interface UserModel {
  idUser?: number;
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  phone?: string;
  cin?: string;
  address?: string;
  birthDate?: Date;
  createdAt?: Date;
  updatedAt?: Date;
  failedAttempts?: number;
  accountLocked?: boolean;
  

  roles?: RoleModel[];
  bankAccount?: BankAccountModel;
  
  guarantorHistory?: any;
  guarantorPaiements?: any[];
  sinistres?: any[];
  contrats?: any[];
  demandesEmises?: any[];
  demandesRecues?: any[];
  informationsGuarant?: any;
} 