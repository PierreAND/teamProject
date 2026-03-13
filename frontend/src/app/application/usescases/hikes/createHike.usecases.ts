import { HikeRepository, HIKE_REPOSITORY_TOKEN } from '../../../domain/repositories/hike.repository';
import { Hike } from '../../../domain/models/hike.model';
import { Injectable, Inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import { AuthResponse } from '../../../domain/models/auth.model';


@Injectable()
export class CreateHikeUseCase {
  constructor(
    @Inject(HIKE_REPOSITORY_TOKEN) private hikeRepository: HikeRepository
  ) {}

  execute(hike: Hike): Observable<Hike> {
    return this.hikeRepository.createHike(hike);
  }
}
