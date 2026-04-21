import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { ElementApiResponse, ElementCataleg } from '../models/element.model';
import { adaptarElementsApi } from '../adaptadors/element.adaptador';

@Injectable({
  providedIn: 'root'
})
export class ElementService {

  private readonly apiUrl = environment.apiUrl;

  // Signals privades amb escriptura
  private readonly _elements = signal<ElementCataleg[]>([]);
  private readonly _carregant = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);

  // Signals de lectura (asReadonly)
  readonly elements = this._elements.asReadonly();
  readonly carregant = this._carregant.asReadonly();
  readonly error = this._error.asReadonly();

  constructor(private http: HttpClient) {}

  /**
   * Carrega les pel·lícules populars des de l'API (popular=true).
   */
  obtenirPopulars(): void {
    this._carregant.set(true);
    this._error.set(null);
    this._elements.set([]);

    this.http.get<ElementApiResponse[]>(`${this.apiUrl}/pellicules?popular=true`)
      .subscribe({
        next: (dades) => {
          this._elements.set(adaptarElementsApi(dades));
          this._carregant.set(false);
        },
        error: (err: HttpErrorResponse) => {
          this._error.set(this.generarMissatgeError(err));
          this._carregant.set(false);
        }
      });
  }

  /**
   * Cerca pel·lícules per nom consultant l'API.
   */
  cercar(terme: string): void {
    if (!terme.trim()) {
      this.obtenirPopulars();
      return;
    }

    this._carregant.set(true);
    this._error.set(null);
    this._elements.set([]);

    this.http.get<ElementApiResponse[]>(`${this.apiUrl}/pellicules?nom_like=${terme}`)
      .subscribe({
        next: (dades) => {
          this._elements.set(adaptarElementsApi(dades));
          this._carregant.set(false);
        },
        error: (err: HttpErrorResponse) => {
          this._error.set(this.generarMissatgeError(err));
          this._carregant.set(false);
        }
      });
  }

  private generarMissatgeError(err: HttpErrorResponse): string {
    if (err.status === 0) {
      return 'No s\'ha pogut connectar amb el servidor. Comprova que el json-server està en marxa.';
    } else if (err.status === 404) {
      return 'El recurs sol·licitat no s\'ha trobat (404).';
    } else {
      return `Error inesperat (${err.status}): ${err.message}`;
    }
  }
}
