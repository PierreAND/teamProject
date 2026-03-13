import { InjectionToken } from "@angular/core";
import { Observable } from "rxjs";
import { Comment } from "../models/comment.model";

export const COMMENT_REPOSITORY_TOKEN = new InjectionToken<ICommentRepository>('COMMENT_REPOSITORY_TOKEN');

export interface ICommentRepository {
    create(comment: Omit<Comment, 'Id'>): Observable<Comment>;
    update(id: number, comment: Partial<Comment>): Observable<Comment>;
    delete(id: number): Observable<void>;
    getAllComment(hikeId: number): Observable<Comment[]>;
}