import { Inject, Injectable } from '@angular/core';
import {
  IProfilRepository,
  PROFIL_REPOSITORY_TOKEN,
} from '../../domain/repositories/IprofileRepository.interface';
import { User } from '../../domain/models/user.model';
import { Observable } from 'rxjs';

@Injectable()

export class updateProfileUseCase {
  constructor(
    @Inject(PROFIL_REPOSITORY_TOKEN)
    private profileRepository: IProfilRepository
  ) {}

  execute(user: Partial<User>): Observable<User> {
    return this.profileRepository.updateProfile(user);
  }

}

