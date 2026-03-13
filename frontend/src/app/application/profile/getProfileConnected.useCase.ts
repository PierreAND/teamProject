import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { User } from "../../domain/models";
import { IProfilRepository, PROFIL_REPOSITORY_TOKEN } from "../../domain/repositories/IprofileRepository.interface";

@Injectable()

export class GetProfileConnectedUseCase {
    constructor (
        @Inject(PROFIL_REPOSITORY_TOKEN) private profileRepository : IProfilRepository
    ) {}

    execute(): Observable<User> {
        return this.profileRepository.getProfileConnected()
    }
}