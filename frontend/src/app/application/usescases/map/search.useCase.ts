import {NavigationRepository} from '../../../domain/repositories/navigation.repository';
import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SearchUseCase {
  constructor(private navigationRepository: NavigationRepository) {}

  execute(point: string) {
    return this.navigationRepository.searchPoint(point);
  }
}
