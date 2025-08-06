import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaiementPoliceAssurance } from '../models/PaiementPoliceAssurance';
import { loadStripe, Stripe } from '@stripe/stripe-js';

@Injectable({
  providedIn: 'root'
})
export class PaiementPoliceAssuranceService {
  private api = 'http://localhost:8880/PaiementPoliceAssurance';



  private stripePromise: Promise<Stripe | null> = loadStripe('your-publishable-key-here');

  constructor(private http: HttpClient) { }

  // Basic CRUD operations
  addPaiement(paiement: PaiementPoliceAssurance): Observable<PaiementPoliceAssurance> {
    return this.http.post<PaiementPoliceAssurance>(this.api, paiement);
  }

  updatePaiement(id:number, paiement: PaiementPoliceAssurance): Observable<PaiementPoliceAssurance> {
    return this.http.put<PaiementPoliceAssurance>(`${this.api}/${id}`, paiement);

  }

  deletePaiement(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/delete/${id}`);
  }

  getPaiementById(id: number): Observable<PaiementPoliceAssurance> {
    return this.http.get<PaiementPoliceAssurance>(`${this.api}/${id}`);

  }

  getAllPaiements(): Observable<PaiementPoliceAssurance[]> {
    return this.http.get<PaiementPoliceAssurance[]>(`${this.api}/all`);
  }

  // Payment processing with Stripe
  async effectuerPaiement(idPoliceAssurance: number, montant: number): Promise<string> {
    try {
      const stripe = await this.stripePromise;
      if (!stripe) {
        throw new Error('Stripe failed to initialize');
      }

      // Create payment intent on your server
      const paymentIntent = await this.http.post<any>(`${this.api}/create-payment-intent`, {
        idPoliceAssurance,
        montant
      }).toPromise();

      // Confirm payment with Stripe
      const { error } = await stripe.confirmPayment({
        elements: stripe.elements(),
        clientSecret: paymentIntent.clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/payment-confirmation`,
        },
      });

      if (error) {
        throw error;
      }

      return 'Payment successful';
    } catch (error) {
      console.error('Payment error:', error);
      throw error;
    }
  }

  // Scheduled payment reminders (would be handled by backend in reality)
  getUpcomingPayments(): Observable<PaiementPoliceAssurance[]> {
    return this.http.get<PaiementPoliceAssurance[]>(`${this.api}/upcoming`);
  }

  // Email notification simulation
  sendPaymentReminder(email: string, dateLimite: string): Observable<void> {
    return this.http.post<void>(`${this.api}/send-reminder`, { email, dateLimite });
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
