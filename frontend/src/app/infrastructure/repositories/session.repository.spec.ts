import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { SessionRepository } from './session.repository';
import { ApiService } from '../api/api.service';
import { API_CONFIG } from '../api/api.config';
import { Session } from '../../domain/models/session.model';

describe('SessionRepository', () => {
  let repository: SessionRepository;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [SessionRepository, ApiService]
    });

    repository = TestBed.inject(SessionRepository);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(repository).toBeTruthy();
  });

  it('should get all sessions', () => {
    const mockSessions: Session[] = [{
      Id: 1,
      HikeId: 1,
      Title: 'Test Session',
      Description: 'Test Description',
      Date: new Date(),
      TimerStart: new Date(),
      TimerEnd: new Date(),
      Weather: 'Sunny',
      Distance: 5.5,
      UserId: 1,
      Rank: 1
    }];

    repository.getAll().subscribe(sessions => {
      expect(sessions).toEqual(mockSessions);
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.sessions}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockSessions);
  });

  it('should get sessions by hike id', () => {
    const mockSessions: Session[] = [{
      Id: 1,
      HikeId: 1,
      Title: 'Test Session',
      Description: 'Test Description',
      Date: new Date(),
      TimerStart: new Date(),
      TimerEnd: new Date(),
      Weather: 'Sunny',
      Distance: 5.5,
      UserId: 1,
      Rank: 1
    }];

    repository.getByHikeId(1).subscribe(sessions => {
      expect(sessions).toEqual(mockSessions);
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.sessions}/hike/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockSessions);
  });
});
