import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CommentRepository } from './comment.repository';
import { ApiService } from '../api/api.service';
import { API_CONFIG } from '../api/api.config';
import { Comment } from '../../domain/models/comment.model';

describe('CommentRepository', () => {
  let repository: CommentRepository;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CommentRepository, ApiService]
    });

    repository = TestBed.inject(CommentRepository);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(repository).toBeTruthy();
  });

  it('should get comments by hike id', () => {
    const mockComments: Comment[] = [{
      Id: 1,
      Content: 'Test comment',
      UserId: 1,
      HikeId: 1,
      CreatedAt: new Date(),
      UpdatedAt: new Date(),
      User: {
        Pseudo: 'testuser'
      }
    }];

    repository.getByHikeId(1).subscribe(comments => {
      expect(comments).toEqual(mockComments);
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.hikes}/1/comments`);
    expect(req.request.method).toBe('GET');
    req.flush(mockComments);
  });

  it('should create a comment', () => {
    const mockComment: Comment = {
      Id: 1,
      Content: 'New comment',
      UserId: 1,
      HikeId: 1,
      CreatedAt: new Date(),
      UpdatedAt: new Date()
    };

    repository.create(1, 'New comment').subscribe(comment => {
      expect(comment).toEqual(mockComment);
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.hikes}/1/comments`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ content: 'New comment' });
    req.flush(mockComment);
  });

  it('should update a comment', () => {
    const mockComment: Comment = {
      Id: 1,
      Content: 'Updated comment',
      UserId: 1,
      HikeId: 1,
      CreatedAt: new Date(),
      UpdatedAt: new Date()
    };

    repository.update(1, 1, 'Updated comment').subscribe(comment => {
      expect(comment).toEqual(mockComment);
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.hikes}/1/comments/1`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({ content: 'Updated comment' });
    req.flush(mockComment);
  });

  it('should delete a comment', () => {
    repository.delete(1, 1).subscribe(response => {
      expect(response).toBeNull();
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.hikes}/1/comments/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
