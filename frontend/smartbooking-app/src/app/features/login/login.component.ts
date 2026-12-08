import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  modoRegistro = false;
  cargando = false;
  errorMsg = '';

  loginForm: FormGroup;
  registroForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(4)]],
    });

    this.registroForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      first_name: [''],
      last_name: [''],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  alternarModo(registro: boolean): void {
    this.modoRegistro = registro;
    this.errorMsg = '';
  }

  submitLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.cargando = true;
    this.errorMsg = '';
    const { username, password } = this.loginForm.value;

    this.authService.login(username, password).subscribe({
      next: () => {
        this.cargando = false;
        this.router.navigate(['/reservas']);
      },
      error: (err) => {
        this.cargando = false;
        this.errorMsg = err?.error?.detail || 'No se pudo iniciar sesión. Verificá tus datos.';
      },
    });
  }

  submitRegistro(): void {
    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }
    this.cargando = true;
    this.errorMsg = '';

    this.authService.registro(this.registroForm.value).subscribe({
      next: () => {
        this.cargando = false;
        this.router.navigate(['/reservas']);
      },
      error: (err) => {
        this.cargando = false;
        this.errorMsg =
          err?.error?.username?.[0] ||
          err?.error?.email?.[0] ||
          err?.error?.password?.[0] ||
          'No se pudo completar el registro.';
      },
    });
  }
}