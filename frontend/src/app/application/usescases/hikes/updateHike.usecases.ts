
import { Hike } from '../../../domain/models/hike.model';
import { Injectable, Inject } from '@angular/core';
import { HIKE_REPOSITORY_TOKEN, HikeRepository } from '../../../domain/repositories/hike.repository';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
  })
export class UpdateHikeUseCase {
  constructor(@Inject(HIKE_REPOSITORY_TOKEN)private hikeRepository: HikeRepository) {}

  execute(Id: number, hike: Hike): Observable<Hike> {
    return this.hikeRepository.updateHike(Id, hike);
  }
}