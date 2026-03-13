import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UserRepository } from './user.repository';
import { ApiService } from '../api/api.service';
import { API_CONFIG } from '../api/api.config';
import { User } from '../../domain/models/user.model';

describe('UserRepository', () => {
  let repository: UserRepository;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UserRepository, ApiService]
    });

    repository = TestBed.inject(UserRepository);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(repository).toBeTruthy();
  });

  it('should get user profile', () => {
    const mockUser: User = {
      Id: 1,
      firstame: 'John',
      Lastname: 'Doe',
      Email: 'john@example.com',
      Pseudo: 'johndoe',
      City: 'Test City',
      CreatedAt: new Date(),
      UpdatedAt: new Date()
    };

    repository.getProfile().subscribe(user => {
      expect(user).toEqual(mockUser);
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.users}/profile`);
    expect(req.request.method).toBe('GET');
    req.flush(mockUser);
  });

  it('should update user profile', () => {
    const mockUser: User = {
      Id: 1,
      Firstname: 'John',
      Lastname: 'Doe',
      Email: 'john@example.com',
      Pseudo: 'johndoe',
      City: 'Updated City',
      CreatedAt: new Date(),
      UpdatedAt: new Date()
    };

    const updateData = { City: 'Updated City' };

    repository.updateProfile(updateData).subscribe(user => {
      expect(user).toEqual(mockUser);
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.users}/profile`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updateData);
    req.flush(mockUser);
  });
});
