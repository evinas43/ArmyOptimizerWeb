import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { API_URI } from '../lib/Const';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private BASE_URL = API_URI;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');

    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }

  // 🔵 GET
  async get<T>(url: string): Promise<T> {
    try {
      return await firstValueFrom(
        this.http.get<T>(`${this.BASE_URL}${url}`, {
          headers: this.getHeaders()
        })
      );
    } catch (error) {
      console.error('GET ERROR:', error);
      throw error;
    }
  }

  // 🟢 POST
  async post<T>(url: string, body?: any): Promise<T> {
    try {
      return await firstValueFrom(
        this.http.post<T>(`${this.BASE_URL}${url}`, body, {
          headers: this.getHeaders()
        })
      );
    } catch (error) {
      console.error('POST ERROR:', error);
      throw error;
    }
  }

  // 🟡 PUT
  async put<T>(url: string, body: any): Promise<T> {
    try {
      return await firstValueFrom(
        this.http.put<T>(`${this.BASE_URL}${url}`, body, {
          headers: this.getHeaders()
        })
      );
    } catch (error) {
      console.error('PUT ERROR:', error);
      throw error;
    }
  }

  // 🔴 DELETE
  async delete<T>(url: string): Promise<T> {
    try {
      return await firstValueFrom(
        this.http.delete<T>(`${this.BASE_URL}${url}`, {
          headers: this.getHeaders()
        })
      );
    } catch (error) {
      console.error('DELETE ERROR:', error);
      throw error;
    }
  }
}