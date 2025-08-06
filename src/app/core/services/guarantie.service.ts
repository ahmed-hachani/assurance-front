import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GarantieModel } from '../models/guarantie.model';
import { CreditModel } from '../models/credit-model';
import { environment } from '../../../environments/environment';



@Injectable({
  providedIn: 'root'
})
export class GuarantieService {
  
  
  private readonly baseUrl = `${environment.apiUrl}/garantie`;

  constructor(private http: HttpClient) { }



  /**
   * Create a new garantie
   * @param garantie The garantie object to create
   * @returns The created garantie
   */
  create(garantie: GarantieModel): Observable<GarantieModel> {
    return this.http.post<GarantieModel>(this.baseUrl, garantie);
  }

  /**
   * Update an existing garantie
   * @param garantie The garantie object with updated data
   * @returns The updated garantie
   */
  update(garantie: GarantieModel): Observable<GarantieModel> {
    return this.http.put<GarantieModel>(this.baseUrl, garantie);
  }

  /**
   * Delete a garantie by ID
   * @param id The garantie ID to delete
   */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a garantie by ID
   * @param id The garantie ID to retrieve
   * @returns The garantie with the specified ID
   */
  getById(id: number): Observable<GarantieModel> {
    return this.http.get<GarantieModel>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get all garanties
   * @returns List of all garanties
   */
  getAll(): Observable<GarantieModel[]> {
    return this.http.get<GarantieModel[]>(this.baseUrl);
  }

  /**
   * Generate and download a garantie PDF
   * @param id The garantie ID to generate PDF for
   * @returns PDF file as a Blob
   */
  downloadGarantiePDF(id: number): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/telecharger-garantie-pdf/${id}`, {
      responseType: 'blob'
    });
  }

  /**
   * Get all credits guaranteed by a specific guarantor
   * @param guarantorId The guarantor's ID
   * @returns List of credits guaranteed by the specified guarantor
   */
  getCreditsGuaranteedByUser(guarantorId: number): Observable<CreditModel[]> {
   
    return this.http.get<CreditModel[]>(`${this.baseUrl}/guarantor/3/credits`);
  }

  /**
   * Helper method to download a garantie PDF and trigger browser download
   * @param id The garantie ID
   * @param filename Optional custom filename (defaults to "garantie_ID.pdf")
   */
  downloadAndSaveGarantiePDF(id: number, filename?: string): void {
    this.downloadGarantiePDF(id).subscribe(blob => {
      const actualFilename = filename || `garantie_${id}.pdf`;
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = actualFilename;
      link.click();
      window.URL.revokeObjectURL(url);
    });
  }
}
