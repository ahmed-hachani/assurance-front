export interface TransactionCredit {
  id?: number;
  amount?: number;
  date?: Date;
  type?: string;  // CREDIT or REMBOURSEMENT
  creditId?: number;
  accountId?: number;
  status?: string;
} 