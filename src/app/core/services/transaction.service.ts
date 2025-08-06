import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { TransactionBank } from '../models/transaction-bank.model';
import { TransactionCredit } from '../models/transaction-credit.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private apiUrl = `${environment.apiUrl}/transactions-bank`;

  constructor(private http: HttpClient) { }

  /**
   * Perform a withdrawal from a bank account
   * @param accountId Bank account ID
   * @param pwd_BankAccount Bank account password
   * @param montant Amount to withdraw
   * @param description Transaction description
   * @returns Observable of the transaction
   */
  effectuerRetrait(
    accountId: number,
    pwd_BankAccount: string,
    montant: number,
    description: string
  ): Observable<TransactionBank> {
    const params = new HttpParams()
      .set('pwd_BankAccount', pwd_BankAccount)
      .set('montant', montant.toString())
      .set('description', description);

    return this.http.post<TransactionBank>(
      `${this.apiUrl}/retrait/${accountId}`,
      null,
      { params }
    );
  }

  /**
   * Make a deposit to a bank account
   * @param accountId Bank account ID
   * @param pwd_BankAccount Bank account password
   * @param montant Amount to deposit
   * @param description Transaction description
   * @returns Observable of the transaction
   */
  effectuerDepot(
    accountId: number,
    pwd_BankAccount: string,
    montant: number,
    description: string
  ): Observable<TransactionBank> {
    const params = new HttpParams()
      .set('pwd_BankAccount', pwd_BankAccount)
      .set('montant', montant.toString())
      .set('description', description);

    return this.http.post<TransactionBank>(
      `${this.apiUrl}/depot/${accountId}`,
      null,
      { params }
    );
  }

  /**
   * Make a guarantee repayment
   * @param garantieId Guarantee ID
   * @param accountId Bank account ID
   * @param pwd_BankAccount Bank account password
   * @param montant Amount to repay
   * @returns Observable of void
   */
  effectuerRemboursementGarantie(
    garantieId: number,
    accountId: number,
    pwd_BankAccount: string,
    montant: number
  ): Observable<void> {
    const params = new HttpParams()
      .set('accountId', accountId.toString())
      .set('pwd_BankAccount', pwd_BankAccount)
      .set('montant', montant.toString());

    return this.http.post<void>(
      `${this.apiUrl}/effectuer_remboursement_credit_by_guarantor/${garantieId}`,
      null,
      { params }
    );
  }

  /**
   * Make a bank transfer
   * @param ribSource Source RIB 
   * @param pwd_BankAccount Bank account password
   * @param ribDestination Destination RIB
   * @param montant Amount to transfer
   * @returns Observable of the response message
   */
  effectuerVirement(
    ribSource: string,
    pwd_BankAccount: string,
    ribDestination: string,
    montant: number
  ): Observable<string> {
    const params = new HttpParams()
      .set('ribSource', ribSource)
      .set('pwd_BankAccount', pwd_BankAccount)
      .set('ribDestination', ribDestination)
      .set('montant', montant.toString());

    return this.http.post<string>(
      `${this.apiUrl}/virement`,
      null,
      { params, responseType: 'text' as 'json' }
    );
  }

  /**
   * Make a credit transaction (CREDIT or REPAYMENT)
   * @param creditId Credit ID
   * @param accountId Bank account ID
   * @param type Transaction type (CREDIT or REMBOURSEMENT)
   * @param montant Amount
   * @returns Observable of the response message
   */
  effectuerTransactionCredit(
    creditId: number,
    accountId: number,
    type: string,
    montant: number
  ): Observable<string> {
    const params = new HttpParams()
      .set('creditId', creditId.toString())
      .set('accountId', accountId.toString())
      .set('type', type)
      .set('montant', montant.toString());

    return this.http.post<string>(
      `${this.apiUrl}/effectuer_remboursement_credit_by_borrower`,
      null,
      { params, responseType: 'text' as 'json' }
    );
  }

  /**
   * Get all transactions for a specific credit
   * @param creditId Credit ID
   * @returns Observable of the list of credit transactions
   */
  getTransactionsByCredit(creditId: number): Observable<TransactionCredit[]> {
    return this.http.get<TransactionCredit[]>(`${this.apiUrl}/credit/${creditId}`);
  }

  /**
   * Get all transactions for a specific user
   * @param userId User ID
   * @returns Observable of the list of bank transactions
   */
  getUserTransactions(userId: number): Observable<TransactionBank[]> {
    return this.http.get<TransactionBank[]>(`${this.apiUrl}/get-transactions-for-specifique-user/${userId}`);
  }

  /**
   * Get all transactions for a specific bank account
   * @param accountId Bank account ID
   * @returns Observable of the list of bank transactions
   */
  getAccountTransactions(accountId: number): Observable<TransactionBank[]> {
    return this.http.get<TransactionBank[]>(`${this.apiUrl}/account/${accountId}`);
  }
}
