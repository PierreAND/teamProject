import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Session } from '../../domain/models/session.model';
import { ISessionRepository } from '../../domain/repositories/IsessionRepository.interface';
import { API_CONFIG } from '../api/api.config';
import { ApiService } from '../api/api.service';

@Injectable({
  providedIn: 'root'
})
export class SessionRepository implements ISessionRepository {
  constructor(private api: ApiService) {}

  getAll(): Observable<Session[]> {
    return this.api.get<Session[]>(API_CONFIG.endpoints.sessions);
  }

  getById(id: number): Observable<Session> {
    return this.api.get<Session>(`${API_CONFIG.endpoints.sessions}/${id}`);
  }

  create(session: Omit<Session, 'Id'>): Observable<Session> {
    return this.api.post<Session>(API_CONFIG.endpoints.sessions, session);
  }

  update(id: number, session: Partial<Session>): Observable<Session> {
    return this.api.put<Session>(`${API_CONFIG.endpoints.sessions}/${id}`, session);
  }

  delete(id: number): Observable<void> {
    const options = {
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true,
    };
    return this.api.delete(`${API_CONFIG.endpoints.sessions}/${id}`, options);
  }

  getByHikeId(hikeId: number): Observable<Session[]> {
    return this.api.get<Session[]>(`${API_CONFIG.endpoints.sessions}/hike/${hikeId}`);
  }
}
