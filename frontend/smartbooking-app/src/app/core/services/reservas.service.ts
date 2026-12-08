import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Sala {
  id: number;
  nombre: string;
  capacidad: number;
  descripcion: string;
  activa: boolean;
}

export interface Reserva {
  id: number;
  usuario: number;
  usuario_username: string;
  usuario_email: string;
  sala: number;
  sala_nombre: string;
  fecha: string;
  hora_inicio: string;
  hora_fin: string;
  estado: 'CONFIRMADA' | 'CANCELADA';
  motivo: string;
}

export interface FranjaOcupada {
  id: number;
  sala_id: number;
  fecha: string;
  hora_inicio: string;
  hora_fin: string;
}

@Injectable({
  providedIn: 'root',
})
export class ReservasService {
  private readonly baseUrl = 'http://127.0.0.1:8000/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private authHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: token ? `Token ${token}` : '',
    });
  }

  listarSalas(): Observable<Sala[]> {
    return this.http.get<Sala[]>(`${this.baseUrl}/salas/`);
  }

  listarReservas(fecha?: string, salaId?: number): Observable<Reserva[]> {
    let params = new HttpParams();
    if (fecha) params = params.set('fecha', fecha);
    if (salaId) params = params.set('sala', String(salaId));
    return this.http.get<Reserva[]>(`${this.baseUrl}/reservas/`, {
      headers: this.authHeaders(),
      params,
    });
  }

  consultarOcupadas(fecha?: string, salaId?: number): Observable<FranjaOcupada[]> {
    let params = new HttpParams();
    if (fecha) params = params.set('fecha', fecha);
    if (salaId) params = params.set('sala', String(salaId));
    return this.http.get<FranjaOcupada[]>(`${this.baseUrl}/reservas/ocupadas/`, { params });
  }

  crearReserva(payload: {
    sala: number;
    fecha: string;
    hora_inicio: string;
    hora_fin: string;
    motivo?: string;
    usuario?: number;
  }): Observable<Reserva> {
    return this.http.post<Reserva>(`${this.baseUrl}/reservas/`, payload, {
      headers: this.authHeaders(),
    });
  }

  cancelarReserva(id: number): Observable<Reserva> {
    return this.http.patch<Reserva>(
      `${this.baseUrl}/reservas/${id}/cancelar/`,
      {},
      { headers: this.authHeaders() }
    );
  }
}
