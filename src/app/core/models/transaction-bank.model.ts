import { BankAccountModel } from './bank-account.model';

export interface TransactionBank {
  idTransaction?: number;
  compteSource?: BankAccountModel;
  compteDestination?: BankAccountModel;
  typeTransaction?: string; // Enum TransactionType
  montant?: number; // BigDecimal in Java
  fraisBancaires?: number; // BigDecimal in Java
  dateTransaction?: Date;
  description?: string;
  statutTransaction?: string; // Enum StatutTransaction
  treasury?: any; // BankTreasury in Java
  wallet?: any; // Wallet in Java
  bankAccount?: BankAccountModel;
}