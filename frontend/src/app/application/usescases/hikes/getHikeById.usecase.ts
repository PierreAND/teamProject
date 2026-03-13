import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Hike } from '../../../domain/models/hike.model';
import { HIKE_REPOSITORY_TOKEN, HikeRepository } from '../../../domain/repositories/hike.repository';

@Injectable({
  providedIn: 'root'
})
export class GetHikeByIdUseCase {

constructor(
  @Inject(HIKE_REPOSITORY_TOKEN) private hikeRepository: HikeRepository
) {}

  execute(id: number): Observable<Hike> {
  console.log('GetHikeByIdUseCase.execute()', id);
    return this.hikeRepository.getHikeById(id);
  }
}
