import {NavigationRepository} from '../../../domain/repositories/navigation.repository';
import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ReverseSearchUseCase {
  constructor(private navigationRepository: NavigationRepository) {}

  execute(lat: number, lng: number) {
    return this.navigationRepository.reverseGeocode(lat, lng);
  }
}
