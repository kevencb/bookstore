import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { LoginResponse, RegisterData, User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API = 'https://gestor-libros-bc9g.onrender.com/api';

  // signal() es la forma moderna de Angular para estado reactivo.
  // Cuando cambia, los componentes que lo leen se actualizan solos.
  private currentUser = signal<User | null>(this.loadUserFromStorage());

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  // Lee el usuario guardado en localStorage al iniciar la app
  private loadUserFromStorage(): User | null {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  }

  // Llama a POST /auth/login y guarda el token y usuario
  login(email: string, password: string) {
    return this.http.post<LoginResponse>(`${this.API}/auth/login`, { email, password }).pipe(
      tap((res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));
        this.currentUser.set(res.user);
      }),
    );
  }

  // Llama a POST /auth/register
  register(data: RegisterData) {
    return this.http.post(`${this.API}/auth/register`, data);
  }

  // Borra todo y redirige al login
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  // Retorna true leyendo el signal (reactivo).
  // Al leer currentUser() dentro de un computed(), Angular detecta
  // el cambio automáticamente cuando logout() llama a currentUser.set(null).
  isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }

  // Retorna true si el rol del usuario es admin
  isAdmin(): boolean {
    return this.currentUser()?.role === 'admin';
  }

  // Expone el signal para que los componentes puedan leer el usuario
  getUser() {
    return this.currentUser;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
