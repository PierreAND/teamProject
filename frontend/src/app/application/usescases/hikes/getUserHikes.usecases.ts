import { Injectable, Inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Hike } from '../../../domain/models/hike.model';
import { HikeRepository, HIKE_REPOSITORY_TOKEN } from '../../../domain/repositories/hike.repository';

@Injectable({
  providedIn: 'root'
})
export class GetUserHikesUseCase {
  constructor(@Inject(HIKE_REPOSITORY_TOKEN) private hikeRepository: HikeRepository) {}

  execute(): Observable<Hike[]> {
    return this.hikeRepository.getUserHikes();
  }
}