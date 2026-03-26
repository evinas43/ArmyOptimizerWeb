import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { RegisterRequest } from '../../models/register.model';
import { LogInRequest } from '../../models/login.model';
import { API_URI } from '../lib/Const';
import { User } from '../../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private user: any = null;

  constructor(private http: HttpClient) { }

  register(data: RegisterRequest): Observable<any> {
    return this.http.post(`${API_URI}users/register`, data);
  }

  login(data: LogInRequest): Observable<any> {
    return this.http.post(`${API_URI}users/login`, data).pipe(
      tap((res: any) => {
        this.setToken(res.token);
      })
    );
  }
  
  me(): Observable<User> {
    return this.http.get<User>(`${API_URI}users/me`);
  }

  loadUser() {
    if (this.user) return;
    this.me().subscribe({
      next: (res) => {
        this.user = res;
      },
      error: () => {
        this.user = null;
      }
    });
  }
  getUsername(): string {
    return this.user?.username || '';
  }

  setToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    return token !== null && token !== '';
  }

  logout() {
    localStorage.removeItem('token');
    this.user = null;
  }
}