import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PoliceAssurance } from '../models/PoliceAssurance';
import { PaginatedResponse } from '../models/PoliceAssurance'; // Ensure PaginatedResponse is imported

@Injectable({
  providedIn: 'root'
})
export class PoliceAssuranceService {
  private apiUrl = 'http://localhost:8880/policeAssurance';

  constructor(private http: HttpClient) { }

  // Updated to return a PaginatedResponse instead of just an array
  getAll(): Observable<PaginatedResponse<PoliceAssurance>> {
    return this.http.get<PaginatedResponse<PoliceAssurance>>(this.apiUrl);
  }

  getById(id: number): Observable<PoliceAssurance> {
    return this.http.get<PoliceAssurance>(`${this.apiUrl}/${id}`);
  }

  add(police: PoliceAssurance): Observable<PoliceAssurance> {
    return this.http.post<PoliceAssurance>(this.apiUrl, police);
  }

  // ✅ CREATE new payment
  create(payment: PoliceAssurance): Observable<PoliceAssurance> {
    return this.http.post<PoliceAssurance>(this.apiUrl, payment);
  }

  // ✅ UPDATE existing payment
  update(id: number, police: PoliceAssurance): Observable<PoliceAssurance> {
    return this.http.put<PoliceAssurance>(`${this.apiUrl}/${id}`, police);
  }

  // ✅ DELETE payment
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
