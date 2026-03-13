import { InjectionToken } from "@angular/core";
import { Observable } from "rxjs";
import { User } from "../models/user.model";

export const PROFIL_REPOSITORY_TOKEN = new InjectionToken<IProfilRepository>('PROFIL_REPOSITORY_TOKEN');

export interface IProfilRepository {
    updateProfile(user: Partial<User>): Observable<User>;
    getProfileConnected(): Observable<User>;
    updateProfile(user: Partial<User>): Observable<User>;
}