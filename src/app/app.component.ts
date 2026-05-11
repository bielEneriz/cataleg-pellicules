import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AsyncPipe, NgIf } from '@angular/common';
import { AuthService } from './serveis/auth.service';
import { Observable } from 'rxjs';
import { Usuari } from './serveis/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, AsyncPipe, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'cataleg-pellicules';
  usuari$: Observable<Usuari | null>;

  constructor(public authService: AuthService) {
    this.usuari$ = this.authService.obtenirUsuari();
  }
}