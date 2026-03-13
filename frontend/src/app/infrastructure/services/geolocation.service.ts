import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeolocationService {
  getCurrentPosition(): Observable<GeolocationPosition> {
    return from(
      new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      })
    );
  }

  watchPosition(): Observable<GeolocationPosition> {
    return new Observable(observer => {
      const watchId = navigator.geolocation.watchPosition(
        position => observer.next(position),
        error => observer.error(error)
      );

      return () => navigator.geolocation.clearWatch(watchId);
    });
  }
}
