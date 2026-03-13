import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ISessionRepository, SESSION_REPOSITORY_TOKEN } from '../../domain/repositories/IsessionRepository.interface';

@Injectable()
export class DeleteSessionByIdUseCase {
  constructor(
    @Inject(SESSION_REPOSITORY_TOKEN) private sessionRepository: ISessionRepository
  ) {}

  execute(id: number): Observable<void> {
    return this.sessionRepository.delete(id);
  }
}