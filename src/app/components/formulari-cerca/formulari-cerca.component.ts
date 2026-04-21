import { Component, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { debounceTime, distinctUntilChanged, switchMap, map, catchError, Subject, takeUntil } from 'rxjs';
import { Observable, of, timer } from 'rxjs';
import { environment } from '../../../environments/environment';

/** Validador asíncron: comprova si hi ha resultats per al terme cercat */
export function codiDisponibleValidator(http: HttpClient): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value || control.value.length < 2) {
      return of(null);
    }
    return timer(500).pipe(
      switchMap(() =>
        http.get<any[]>(`${environment.apiUrl}/pellicules?nom_like=${control.value}`).pipe(
          map(resultats => resultats.length === 0 ? { sensResultats: true } : null),
          catchError(() => of(null))
        )
      )
    );
  };
}

@Component({
  selector: 'app-formulari-cerca',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulari-cerca.component.html',
  styleUrls: ['./formulari-cerca.component.scss']
})
export class FormulariCercaComponent implements OnInit, OnDestroy {

  @Output() cercaEmesa = new EventEmitter<string>();

  formulari!: FormGroup;
  private destroy$ = new Subject<void>();

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.formulari = this.fb.group({
      termeCerca: [
        '',
        [Validators.minLength(2), Validators.maxLength(50)],
        [codiDisponibleValidator(this.http)]
      ]
    });

    // Cerca automàtica amb debounce de 400 ms
    this.formulari.get('termeCerca')!.valueChanges.pipe(
      debounceTime(400),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(valor => {
      if (this.formulari.get('termeCerca')!.valid) {
        this.cercaEmesa.emit(valor);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get termeCerca() {
    return this.formulari.get('termeCerca')!;
  }

  get mostrarBotoClear(): boolean {
    return !!this.termeCerca.value;
  }

  netejar(): void {
    this.termeCerca.setValue('');
    this.termeCerca.markAsUntouched();
    this.cercaEmesa.emit('');
  }
}
