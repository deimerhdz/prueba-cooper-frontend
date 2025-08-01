import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Credenciales } from '../interfaces/credential.interface';
import { AuthResponse } from '../interfaces/auth-response.interface';
import { catchError, of, tap } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private url = environment.api_url;
  private httpClient = inject(HttpClient);
  private isAuthenticated = false;
  constructor() {
    this.isAuthenticated = !!localStorage.getItem('token');
  }
  login(credenciales: Partial<Credenciales>) {
    return this.httpClient
      .post<AuthResponse>(`${this.url}/auth/login`, credenciales)
      .pipe(
        tap((resp) => this.handleAuthSuccess(resp)),
        catchError((error: any) => this.handleAuthError(error))
      );
  }

  private handleAuthSuccess(resp: AuthResponse) {
    localStorage.setItem('token', resp.token);
    return resp;
  }
  private handleAuthError(error: any) {
    console.log(error);
    this.logout();
    return of(false);
  }
  logout() {
    localStorage.clear();
  }

  isAuthenticatedUser(): boolean {
    return this.isAuthenticated;
  }
}
