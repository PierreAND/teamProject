
import { HttpResponse } from '@angular/common/http';
import {Injectable, OnInit, signal} from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { AuthResponse, LoginCredentials, RegisterCredentials } from '../../domain/models/auth.model';
import { User } from '../../domain/models/user.model';
import { API_CONFIG } from '../api/api.config';
import { ApiService } from '../api/api.service';
import { StorageService } from './storage.service';
import {map} from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  isLogged = signal<boolean>(false);

  constructor(
    private api: ApiService,
    private storage: StorageService
  ) {
    this.loadStoredUser();
   /* this.isLogged.set(localStorage.getItem('logged') === 'true');*/
    this.checkLogged().subscribe();
  }

  private loadStoredUser(): void {
    const storedUser = this.storage.getItem('user') as User | undefined;
    if (storedUser) {
      this.currentUserSubject.next(storedUser);
    }
  }

  checkLogged(): Observable<boolean> {
    return this.api.get<{logged: boolean, user: User}>(API_CONFIG.endpoints.auth.checkLogged)
      .pipe(
        map(response => {
          if (response.logged) {
            this.currentUserSubject.next(response.user!);
            this.isLogged.set(response.logged);
        /*    localStorage.setItem('logged', response.logged ? 'true' : 'false');*/
          }
          return response.logged
        })
      )
  }

  login(credentials: LoginCredentials): Observable<HttpResponse<AuthResponse>> {
    return this.api.post<HttpResponse<AuthResponse>>(API_CONFIG.endpoints.auth.login, credentials).pipe(
      tap(response => {
        console.log(response);
        if (response.body) {
          this.storage.setItem('user', JSON.stringify(response.body!));
        }
        this.currentUserSubject.next(response.body!);
        this.isLogged.set(true);
      /*  localStorage.setItem('logged', 'true');*/
      })
    );
  }

  register(credentials: RegisterCredentials): Observable<HttpResponse<AuthResponse>> {
    return this.api.post<HttpResponse<AuthResponse>>(API_CONFIG.endpoints.auth.register, credentials).pipe(
      tap(response => {
        // this.storage.setItem('token', response.token);
        // this.storage.setItem('user', response.user);
        // this.currentUserSubject.next(response.user);
      })
    );
  }

  logout(): Observable<HttpResponse<void>> {
    return this.api.post<HttpResponse<void>>(API_CONFIG.endpoints.auth.logout, {}).pipe(
      tap((response) => {
        this.storage.removeItem('user');
        this.currentUserSubject.next(null);
        this.isLogged.set(false);
  /*      localStorage.removeItem('logged');*/
      })
    );
  }

  // isAuthenticated(): boolean {
    // return !!this.storage.getItem('token');
    // return this.isLogged;
  // }
}
