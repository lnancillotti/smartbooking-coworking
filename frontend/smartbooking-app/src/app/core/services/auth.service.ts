import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export interface UsuarioAuth {
  id: number;
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
  rol: 'ADMIN' | 'USER';
}

export interface AuthResponse {
  token: string;
  user: UsuarioAuth;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly apiUrl = 'http://127.0.0.1:8000/api/auth';
  private readonly tokenKey = 'sb_token';
  private readonly userKey = 'sb_user';

  private userSubject = new BehaviorSubject<UsuarioAuth | null>(this.obtenerUsuarioGuardado());
  public currentUser$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login/`, { username, password }).pipe(
      tap((res) => this.guardarSesion(res))
    );
  }

  registro(payload: {
    username: string;
    email: string;
    password: string;
    first_name?: string;
    last_name?: string;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/registro/`, payload).pipe(
      tap((res) => this.guardarSesion(res))
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.userSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getCurrentUser(): UsuarioAuth | null {
    return this.userSubject.value;
  }

  isLoggedIn(): boolean {
    return Boolean(this.getToken());
  }

  isAdmin(): boolean {
    return this.getCurrentUser()?.rol === 'ADMIN';
  }

  private guardarSesion(res: AuthResponse): void {
    localStorage.setItem(this.tokenKey, res.token);
    localStorage.setItem(this.userKey, JSON.stringify(res.user));
    this.userSubject.next(res.user);
  }

  private obtenerUsuarioGuardado(): UsuarioAuth | null {
    const raw = localStorage.getItem(this.userKey);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as UsuarioAuth;
    } catch {
      return null;
    }
  }
}