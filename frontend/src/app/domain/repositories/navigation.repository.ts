import { Observable } from 'rxjs';
import { Road } from '../models/road-model';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})

export abstract class NavigationRepository {
  abstract calculateRoute(startPoint: {lat: number, lng: number}, endPoint:  {lat: number, lng: number}): Observable<Road>;
  abstract searchPoint(point: string): Observable<any>;
  abstract reverseGeocode(lat: number, lng: number): Observable<any>;
}
