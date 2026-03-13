import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { NavigationRepository } from '../../../domain/repositories/navigation.repository';
import { Road } from '../../../domain/models/road-model';

@Injectable({
  providedIn: 'root',
})
export class CalculateRouteUseCase {
/*  constructor(private navigationRepository: NavigationRepository) {}

  execute(startPoint: [number, number], endPoint: [number, number]): Observable<Road> {
  /!*  return this.navigationRepository.calculateRoute(startPoint, endPoint).pipe(
      map((route) => {
        console.log(route, 'route')
        console.log('Raw duration value:', route.duration);

        const durationInSeconds = Math.floor(Number(route.duration));
        console.log('Raw route duration:', route.duration);
        return {
          ...route,
          distanceKm: this.convertToKm(route.distance),
          durationFormatted: this.convertToTime(durationInSeconds),
        };
      })
    );*!/
  }

  private convertToKm(distance: number): number {
    return distance / 1000;
  }

  public convertToTime(duration: number): string {
    const hours = Math.floor(duration / 3600);
    const minutes = Math.floor((duration % 3600) / 60);
    const seconds = Math.floor(duration % 60);
    return `${this.padZero(hours)}:${this.padZero(minutes)}:${this.padZero(seconds)}`;
  }

  private padZero(value: number): string {
    return value < 10 ? `0${value}` : `${value}`;
  }*/
}
