import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, UsuarioAuth } from '../../core/services/auth.service';
import { FranjaOcupada, Reserva, ReservasService, Sala } from '../../core/services/reservas.service';

@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './reservas.component.html',
})
export class ReservasComponent implements OnInit {
  usuarioActual: UsuarioAuth | null = null;
  salas: Sala[] = [];
  reservas: Reserva[] = [];
  franjasOcupadas: FranjaOcupada[] = [];

  reservaForm: FormGroup;
  mensajeExito = '';
  mensajeError = '';
  enviando = false;

  constructor(
    private fb: FormBuilder,
    private reservasService: ReservasService,
    public authService: AuthService,
    private router: Router
  ) {
    const hoy = new Date().toISOString().split('T')[0];

    this.reservaForm = this.fb.group({
      sala: ['', [Validators.required]],
      fecha: [hoy, [Validators.required]],
      hora_inicio: ['09:00', [Validators.required]],
      hora_fin: ['11:00', [Validators.required]],
      motivo: [''],
    });
  }

  ngOnInit(): void {
    this.usuarioActual = this.authService.getCurrentUser();
    this.cargarSalas();
    this.cargarReservas();

    this.reservaForm.get('sala')?.valueChanges.subscribe(() => this.actualizarDisponibilidad());
    this.reservaForm.get('fecha')?.valueChanges.subscribe(() => this.actualizarDisponibilidad());
  }

  cargarSalas(): void {
    this.reservasService.listarSalas().subscribe({
      next: (salas) => {
        this.salas = salas.filter((s) => s.activa);
        if (this.salas.length > 0 && !this.reservaForm.get('sala')?.value) {
          this.reservaForm.patchValue({ sala: this.salas[0].id });
        }
        this.actualizarDisponibilidad();
      },
      error: () => {
        this.mensajeError = 'No se pudieron cargar las salas.';
      },
    });
  }

  cargarReservas(): void {
    this.reservasService.listarReservas().subscribe({
      next: (data) => {
        this.reservas = data;
      },
      error: () => {
        this.mensajeError = 'No se pudieron cargar las reservas.';
      },
    });
  }

  actualizarDisponibilidad(): void {
    const salaId = Number(this.reservaForm.get('sala')?.value) || undefined;
    const fecha = this.reservaForm.get('fecha')?.value || undefined;
    this.reservasService.consultarOcupadas(fecha, salaId).subscribe({
      next: (franjas) => {
        this.franjasOcupadas = franjas;
      },
      error: () => {
        this.franjasOcupadas = [];
      },
    });
  }

  crearReserva(): void {
    this.mensajeExito = '';
    this.mensajeError = '';

    if (this.reservaForm.invalid) {
      this.reservaForm.markAllAsTouched();
      return;
    }

    const { sala, fecha, hora_inicio, hora_fin, motivo } = this.reservaForm.value;
    if (hora_fin <= hora_inicio) {
      this.mensajeError = 'La hora de fin debe ser posterior a la hora de inicio.';
      return;
    }

    this.enviando = true;
    this.reservasService
      .crearReserva({
        sala: Number(sala),
        fecha,
        hora_inicio,
        hora_fin,
        motivo: motivo || '',
      })
      .subscribe({
        next: () => {
          this.enviando = false;
          this.mensajeExito = 'Reserva creada correctamente.';
          this.reservaForm.patchValue({ motivo: '' });
          this.cargarReservas();
          this.actualizarDisponibilidad();
        },
        error: (err) => {
          this.enviando = false;
          const data = err?.error;
          if (typeof data === 'string') {
            this.mensajeError = data;
          } else if (data?.non_field_errors?.[0]) {
            this.mensajeError = data.non_field_errors[0];
          } else if (data?.hora_fin?.[0]) {
            this.mensajeError = data.hora_fin[0];
          } else if (data?.sala?.[0]) {
            this.mensajeError = data.sala[0];
          } else {
            this.mensajeError = 'No se pudo crear la reserva. Revisá los horarios.';
          }
        },
      });
  }

  cancelar(id: number): void {
    this.mensajeExito = '';
    this.mensajeError = '';
    this.reservasService.cancelarReserva(id).subscribe({
      next: () => {
        this.mensajeExito = 'Reserva cancelada.';
        this.cargarReservas();
        this.actualizarDisponibilidad();
      },
      error: () => {
        this.mensajeError = 'No se pudo cancelar la reserva.';
      },
    });
  }

  cerrarSesion(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}