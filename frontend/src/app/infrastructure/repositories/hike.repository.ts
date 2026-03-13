import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Hike } from '../../domain/models/hike.model';
import { HikeRepository } from '../../domain/repositories/hike.repository';
import { API_CONFIG } from '../api/api.config';
import { ApiService } from '../api/api.service';

@Injectable({
  providedIn: 'root'
})
export class HikeRepositoryImpl implements HikeRepository {
  constructor(private api: ApiService) {}

  getAllHikes(): Observable<Hike[]> {
    return this.api.get<Hike[]>(API_CONFIG.endpoints.hikes);
  }

  getHikeById(id: number): Observable<Hike> {
    return this.api.get<Hike>(`${API_CONFIG.endpoints.hikes}/${id}`);
  }

  getUserHikes() {
    return this.api.get<Hike[]>(`${API_CONFIG.endpoints.hikes}/user`);
  }

  createHike(hike: Omit<Hike, 'Id' | 'CreatedAt' | 'UpdatedAt'>): Observable<Hike> {
    return this.api.post<Hike>(API_CONFIG.endpoints.hikes, hike);
  }

  updateHike(id: number, hike: Partial<Hike>): Observable<Hike> {
    return this.api.put<Hike>(`${API_CONFIG.endpoints.hikes}/${id}`, hike);
  }

  deleteHike(id: number): Observable<void> {
    const options = {
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true, 
    };
    return this.api.delete<void>(`${API_CONFIG.endpoints.hikes}/${id}`, options);
  }
}