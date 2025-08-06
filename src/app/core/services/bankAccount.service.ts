import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BankAccountModel } from '../models/bank-account.model';

@Injectable({
  providedIn: 'root'
})
export class BankAccountService {
  private apiUrl = `${environment.apiUrl}/bank-accounts`;

  constructor(private http: HttpClient) { }

  /**
   * Create a new bank account
   * @param account The bank account data
   * @returns Observable of the created bank account
   */
  createAccount(account: BankAccountModel): Observable<BankAccountModel> {
    return this.http.post<BankAccountModel>(this.apiUrl, account);
  }

  /**
   * Get a bank account by ID
   * @param id The bank account ID
   * @returns Observable of the bank account
   */
  getAccount(id: number): Observable<BankAccountModel> {
    return this.http.get<BankAccountModel>(`${this.apiUrl}/${id}`);
  }

  /**
   * Get all bank accounts for a user
   * @param userId The user ID
   * @returns Observable of the user's bank accounts (array)
   */
  getUserBankAccount(userId: number): Observable<BankAccountModel[]> {
    return this.http.get<BankAccountModel[]>(`${this.apiUrl}/user/${userId}`);
  }

  /**
   * Verify a bank account by RIB
   * @param rib The RIB (Relevé d'Identité Bancaire)
   * @returns Observable of the verification result
   */
  verifyAccount(rib: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/verify/${rib}`);
  }

  /**
   * Change the password for a bank account
   * @param accountId The bank account ID
   * @param newPassword The new password
   * @returns Observable of the response message
   */
  changePassword(accountId: number, newPassword: string): Observable<string> {
    const params = new HttpParams().set('newPassword', newPassword);
    return this.http.put<string>(
      `${this.apiUrl}/${accountId}/change-password-For-MyBankAccount`, 
      null, 
      { params }
    );
  }
}
