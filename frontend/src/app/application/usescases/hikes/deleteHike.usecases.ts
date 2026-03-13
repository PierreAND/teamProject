import { Injectable, Inject } from '@angular/core';
import { Observable } from 'rxjs';

import { HikeRepository ,HIKE_REPOSITORY_TOKEN} from '../../../domain/repositories/hike.repository';

@Injectable()
export class DeleteHikeUseCase {
  constructor(@Inject(HIKE_REPOSITORY_TOKEN) private hikeRepository: HikeRepository) {}

  execute(id: number): Observable<void> {
    return this.hikeRepository.deleteHike(id);
  }
}