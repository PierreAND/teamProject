import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { Hike } from '../models/hike.model';

export const HIKE_REPOSITORY_TOKEN = new InjectionToken<HikeRepository>('HikeRepository');

export interface HikeRepository {
  getAllHikes(): Observable<Hike[]>;
  getHikeById(Id: number): Observable<Hike>;
  getUserHikes(): Observable<Hike[]>;
  createHike(hike: Hike): Observable<Hike>;
  updateHike(Id: number, hike: Hike): Observable<Hike>;
  deleteHike(Id: number): Observable<void>;
} 