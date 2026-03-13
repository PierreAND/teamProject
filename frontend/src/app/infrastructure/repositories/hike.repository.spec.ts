import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HikeRepository } from './hike.repository';
import { ApiService } from '../api/api.service';
import { API_CONFIG } from '../api/api.config';
import { Hike } from '../../domain/models/hike.model';

describe('HikeRepository', () => {
  let repository: HikeRepository;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [HikeRepository, ApiService]
    });

    repository = TestBed.inject(HikeRepository);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(repository).toBeTruthy();
  });

  it('should get all hikes', () => {
    const mockHikes: Hike[] = [
      {
        Id: 1,
        Title: 'Test Hike',
        Description: 'Test Description',
        Path: 'test/path',
        Localisation: 'Test Location',
        UserId: 1,
        Distance: 10.5,
        Elevation: 100,
        CreatedAt: new Date(),
        UpdatedAt: new Date()
      }
    ];

    repository.getAll().subscribe(hikes => {
      expect(hikes).toEqual(mockHikes);
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.hikes}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockHikes);
  });

  it('should get hike by id', () => {
    const mockHike: Hike = {
      Id: 1,
      Title: 'Test Hike',
      Description: 'Test Description',
      Path: 'test/path',
      Localisation: 'Test Location',
      UserId: 1,
      Distance: 10.5,
      Elevation: 100,
      CreatedAt: new Date(),
      UpdatedAt: new Date()
    };

    repository.getById(1).subscribe(hike => {
      expect(hike).toEqual(mockHike);
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.hikes}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockHike);
  });
});
