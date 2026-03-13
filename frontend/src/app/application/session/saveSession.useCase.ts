import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Session } from '../../domain/models/session.model';
import { ISessionRepository, SESSION_REPOSITORY_TOKEN } from '../../domain/repositories/IsessionRepository.interface';

@Injectable()
export class SaveSessionUseCase {
  constructor(
    @Inject(SESSION_REPOSITORY_TOKEN) private sessionRepository: ISessionRepository
  ) {}

  execute(session: Session): Observable<Session> {
    return this.sessionRepository.create(session);
  }
}
