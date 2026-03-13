import { Inject, Injectable } from '@angular/core';
import { HikeRepository, HIKE_REPOSITORY_TOKEN } from '../../../domain/repositories/hike.repository';
import { Hike } from '../../../domain/models/hike.model';
import { Observable } from 'rxjs';


@Injectable({
    providedIn: 'root'
  })
  export class GetHikeUseCase {
    constructor(
      @Inject(HIKE_REPOSITORY_TOKEN)private hikeRepository: HikeRepository
    ) {}

    execute(id: number): Observable<Hike | undefined> {
      return this.hikeRepository.getHikeById(id);
    }
  }
