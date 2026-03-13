import { InjectionToken } from "@angular/core";
import { Observable } from "rxjs";
import { Session } from "../models/session.model";

export const SESSION_REPOSITORY_TOKEN = new InjectionToken<ISessionRepository>('SESSION_REPOSITORY_TOKEN');

export interface ISessionRepository {
    getAll(): Observable<Session[]>;
    getById(id: number): Observable<Session>;
    create(session: Omit<Session, 'Id'>): Observable<Session>;
    update(id: number, session: Partial<Session>): Observable<Session>;
    delete(id: number): Observable<void>;
    getByHikeId(hikeId: number): Observable<Session[]>;
}