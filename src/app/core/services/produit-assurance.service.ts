import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProduitAssurance } from '../models/ProduitAssurance';

@Injectable({
  providedIn: 'root'
})
export class ProduitAssuranceService {
  private apiUrl = 'http://localhost:8880/produit-assurance';

  constructor(private http: HttpClient) { }

  getAll(): Observable<ProduitAssurance[]> {
    return this.http.get<ProduitAssurance[]>(`${this.apiUrl}/dto/all`); 
  }

  getById(id: number): Observable<ProduitAssurance> {
    return this.http.get<ProduitAssurance>(`${this.apiUrl}/dto/${id}`); 
  }

  add(produit: ProduitAssurance): Observable<ProduitAssurance> {
    return this.http.post<ProduitAssurance>(this.apiUrl, produit); 
  }

  update(id: number, produit: ProduitAssurance) {
    return this.http.put<ProduitAssurance>(`${this.apiUrl}/update/${id}`, produit);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`); 
  }
}
