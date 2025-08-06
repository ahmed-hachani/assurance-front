import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PaiementPoliceAssurance } from '../models/PaiementPoliceAssurance';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PayementAssuranceService {

  private api = 'http://localhost:8880/PaiementPoliceAssurance';

  constructor(private http: HttpClient) { }

  getAll(): Observable<PaiementPoliceAssurance[]> {
    return this.http.get<PaiementPoliceAssurance[]>(this.api);
  }

  getById(id: number): Observable<PaiementPoliceAssurance> {
    return this.http.get<PaiementPoliceAssurance>(`${this.api}/${id}`);
  }



  // ✅ CREATE new payment
  create(payment: PaiementPoliceAssurance): Observable<PaiementPoliceAssurance> {
    return this.http.post<PaiementPoliceAssurance>(this.api, payment);
  }

  // ✅ UPDATE existing payment
  update(id: number, payment: PaiementPoliceAssurance): Observable<PaiementPoliceAssurance> {
    return this.http.put<PaiementPoliceAssurance>(`${this.api}/update`, payment);
  }

  // ✅ DELETE payment
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/delete/${id}`);
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Une erreur est survenue lors de la communication avec le serveur.';
    if (error.status === 0) {
      errorMessage = 'Impossible de se connecter au serveur. Vérifiez si le serveur est en marche.';
    } else if (error.status === 404) {
      errorMessage = 'Ressource non trouvée.';
    } else if (error.status === 400) {
      errorMessage = error.error?.message || 'Requête invalide.';
    }
    return throwError(() => new Error(errorMessage));
  }
}
function throwError(arg0: () => Error): Observable<never> {
  return new Observable<never>((subscriber) => {
    subscriber.error(arg0());
  });
}


