import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { AuthService } from '../../serveis/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  email = '';
  contrasenya = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  enviar() {
    if (this.authService.login(this.email, this.contrasenya)) {
      this.router.navigate(['/preferits']);
    } else {
      this.error = 'Credencials incorrectes. Prova admin@test.com / 1234';
    }
  }
}