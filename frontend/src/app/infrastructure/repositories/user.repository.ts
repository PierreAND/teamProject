import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../api/api.service';
import { API_CONFIG } from '../api/api.config';
import { User } from '../../domain/models/user.model';
import { IProfilRepository } from '../../domain/repositories/IprofileRepository.interface';

@Injectable({
  providedIn: 'root'
})
export class UserRepository implements IProfilRepository {
  constructor(private api: ApiService) {}

  getProfileConnected(): Observable<User> {
    return this.api.get<User>(`${API_CONFIG.endpoints.users}/profil`);
  }

  updateProfile(user: Partial<User>): Observable<User> {
    return this.api.put<User>(`${API_CONFIG.endpoints.users}/profil`, user);
  }

  getById(id: number): Observable<User> {
    return this.api.get<User>(`${API_CONFIG.endpoints.users}/${id}`);
  }
}
