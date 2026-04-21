import { Injectable, signal, computed } from '@angular/core';
import { ElementCataleg } from '../models/element.model';

const CLAU_LOCAL_STORAGE = 'preferits-cataleg';

@Injectable({
  providedIn: 'root'
})
export class PreferitsService {

  private readonly _preferits = signal<ElementCataleg[]>([]);

  // Signal de lectura
  readonly preferits = this._preferits.asReadonly();

  // Computed: total de preferits
  readonly totalPreferits = computed(() => this._preferits().length);

  constructor() {
    this.carregarDesLocalStorage();
  }

  private carregarDesLocalStorage(): void {
    try {
      const dades = localStorage.getItem(CLAU_LOCAL_STORAGE);
      if (dades) {
        this._preferits.set(JSON.parse(dades));
      }
    } catch (err) {
      console.error('Error en carregar preferits des de localStorage:', err);
      this._preferits.set([]);
    }
  }

  private guardarALocalStorage(): void {
    try {
      localStorage.setItem(CLAU_LOCAL_STORAGE, JSON.stringify(this._preferits()));
    } catch (err) {
      console.error('Error en guardar preferits a localStorage:', err);
    }
  }

  afegirPreferit(element: ElementCataleg): void {
    if (!this.esPreferit(element.id)) {
      this._preferits.update(llista => [...llista, { ...element, notes: element.notes ?? [] }]);
      this.guardarALocalStorage();
    }
  }

  eliminarPreferit(id: string): void {
    this._preferits.update(llista => llista.filter(e => e.id !== id));
    this.guardarALocalStorage();
  }

  esPreferit(id: string): boolean {
    return this._preferits().some(e => e.id === id);
  }

  actualitzarNotes(id: string, notes: string[]): void {
    this._preferits.update(llista =>
      llista.map(e => e.id === id ? { ...e, notes } : e)
    );
    this.guardarALocalStorage();
  }
}
