import {NavigationRepository} from '../../../domain/repositories/navigation.repository';
import {Injectable} from '@angular/core';

@Injectable(
  {providedIn: 'root'}
)
export class GetHikeDataUseCase {
  constructor(private navigationRepository: NavigationRepository) {}

  execute(startPoint: {lat: number, lng: number}, endPoint:  {lat: number, lng: number}) {
    return this.navigationRepository.calculateRoute(startPoint, endPoint);
  }
}
