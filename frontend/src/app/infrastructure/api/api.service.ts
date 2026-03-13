
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthResponse, LoginCredentials, RegisterCredentials } from '../../domain/models/auth.model';
import { API_CONFIG } from './api.config';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  get<T>(endpoint: string) {
    return this.http.get<T>(`${API_CONFIG.baseUrl}${endpoint}`, {withCredentials: true});
  }

  post<T>(endpoint: string, data: any) {
    const xsrfToken = this.getCsrfToken();
    return this.http.post<T>(`${API_CONFIG.baseUrl}${endpoint}`, data, {
      withCredentials: true,
      headers: {
        'X-XSRF-TOKEN': xsrfToken?? "",
    }});
  }

  put<T>(endpoint: string, data: any) {
    const xsrfToken = this.getCsrfToken();

    return this.http.put<T>(`${API_CONFIG.baseUrl}${endpoint}`, data , {
      withCredentials: true,
      headers: {
        'X-XSRF-TOKEN': xsrfToken?? "",
    }

    });
  }

  delete<T>(endpoint: string, options: { headers: { 'Content-Type': string; }; withCredentials: boolean; }) {
    const xsrfToken = this.getCsrfToken();

    return this.http.delete<T>(`${API_CONFIG.baseUrl}${endpoint}`, {
      withCredentials: true,
      headers: {
        'X-XSRF-TOKEN': xsrfToken?? "",
    }});
  }


  saveRoute(hikes: {}): Observable<any> {
    return this.http.post(`${API_CONFIG.baseUrl}api/hike`, hikes, {
      withCredentials: true
    });
  }

  login(credentials: LoginCredentials): Observable<HttpResponse<AuthResponse>> {
    return this.post<HttpResponse<AuthResponse>>(API_CONFIG.endpoints.auth.login, credentials);
  }

  register(data: RegisterCredentials): Observable<HttpResponse<RegisterCredentials>> {
    return this.post<HttpResponse<RegisterCredentials>>(API_CONFIG.endpoints.auth.register, data);
  }

  // Fonction pour récupérer le token CSRF depuis les cookies
  private getCsrfToken(): string | null {
    const match = document.cookie.match(new RegExp('(^| )XSRF-TOKEN=([^;]+)'));
    console.log(match, 'match');
    return match ? decodeURIComponent(match[2]) : null;
  }

/*  private getCsrfToken(): string | null {
    console.log(document.cookie, 'document.cookie');
    const cookies = document.cookie.split('; ');
    for (const cookie of cookies) {
      const [name, value] = cookie.split('=');
      if (name === 'XSRF-TOKEN') {
        console.log(value, 'value');
        return decodeURIComponent(value);
      }
    }
    return null;
  }*/

}
