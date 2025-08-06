import { AccountType } from './account-type.enum';
import { UserModel } from './user.model';
import { BankTreasuryModel } from './bank-treasury.model'
import { TransactionBank } from './transaction-bank.model';

export interface BankAccountModel {
  idBAnckAccount?: number;
  rib?: string;
  pwd_BankAccount?: string;
  balance?: number;
  user?: UserModel;
  accountType?: AccountType;
  createdAt?: Date;
  lastUpdated?: Date;
  active?: boolean;
  treasury?: BankTreasuryModel;
  transactionsSource?: TransactionBank[];
  transactionsDestination?: TransactionBank[];
} 