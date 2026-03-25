import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RegisterRequest } from '../../models/register.model';
import { LogInRequest } from '../../models/login.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://ArmyOptimizer.somee.com/publish/api/'; 

  constructor(private http: HttpClient) {}

  register(data: RegisterRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}users/register`, data);
  }

  login(data:LogInRequest):Observable<any>{

     return this.http.post(`${this.apiUrl}users/login`, data);
  }
}