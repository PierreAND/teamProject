import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Comment } from '../../domain/models/comment.model';
import { ICommentRepository } from '../../domain/repositories/ICommentRepository.interface';
import { ApiService } from '../api/api.service';
import {Hike} from '../../domain/models/hike.model';
import {API_CONFIG} from '../api';

@Injectable({
  providedIn: 'root'
})
export class CommentRepository implements ICommentRepository {
  constructor(private api: ApiService) {}
  create(comment: Omit<Comment, 'Id'>): Observable<Comment> {
    return this.api.post<Comment>(API_CONFIG.endpoints.comments, comment);
  }
  update(id: number, comment: Partial<Comment>): Observable<Comment> {
    throw new Error('Method not implemented.');
  }
  delete(id: number): Observable<void> {
    throw new Error('Method not implemented.');
  }
  getAllComment(hikeId: number): Observable<Comment[]> {
    return this.api.get<Comment[]>(`${API_CONFIG.endpoints.comments}/${hikeId}`,);
  }
}
