import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService, UsuarioAuth } from './auth.service';

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {
  private readonly apiUrl = 'http://127.0.0.1:8000/api/usuarios';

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

  listarUsuarios(): Observable<UsuarioAuth[]> {
    return this.http.get<UsuarioAuth[]>(`${this.apiUrl}/`, {
      headers: this.authHeaders(),
    });
  }

  crearUsuario(payload: {
    username: string;
    email: string;
    password: string;
    first_name?: string;
    last_name?: string;
    rol: 'ADMIN' | 'USER';
    is_active?: boolean;
  }): Observable<UsuarioAuth> {
    return this.http.post<UsuarioAuth>(`${this.apiUrl}/`, payload, {
      headers: this.authHeaders(),
    });
  }

  actualizarUsuario(
    id: number,
    payload: Partial<{
      username: string;
      email: string;
      first_name: string;
      last_name: string;
      rol: 'ADMIN' | 'USER';
      is_active: boolean;
      password: string;
    }>
  ): Observable<UsuarioAuth> {
    return this.http.patch<UsuarioAuth>(`${this.apiUrl}/${id}/`, payload, {
      headers: this.authHeaders(),
    });
  }
}
