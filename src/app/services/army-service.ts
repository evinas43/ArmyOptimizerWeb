import { Injectable } from '@angular/core';
import { ApiService } from './api';

@Injectable({
  providedIn: 'root'
})
export class ArmyService {
 

  constructor(private api: ApiService) {}

  async getArmies(): Promise<any[]> {
    return await this.api.get<any[]>('users/userArmys');
  }

  async getTokens(): Promise<{ tokens: number }> {
    return await this.api.get<{ tokens: number }>('users/MyTokens');
  }

  async getArmyById(id:number): Promise<any> {
    return await this.api.get<any>(`users/userArmys/${id}`);
  }
}