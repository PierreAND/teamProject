import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { ApiService } from '../api/api.service';
import { StorageService } from './storage.service';
import { API_CONFIG } from '../api/api.config';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let storageSpy: jasmine.SpyObj<StorageService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('StorageService', ['getItem', 'setItem', 'removeItem']);
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        AuthService,
        ApiService,
        { provide: StorageService, useValue: spy }
      ]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    storageSpy = TestBed.inject(StorageService) as jasmine.SpyObj<StorageService>;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login user', () => {
    const mockResponse = {
      token: 'test-token',
      user: {
        Id: 1,
        Firstname: 'John',
        Lastname: 'Doe',
        Email: 'john@example.com',
        Pseudo: 'johndoe',
        City: 'Test City',
        CreatedAt: new Date(),
        UpdatedAt: new Date()
      }
    };

    const loginData = {
      email: 'john@example.com',
      password: 'password123'
    };

    service.login(loginData).subscribe(response => {
      expect(response).toEqual(mockResponse);
      expect(storageSpy.setItem).toHaveBeenCalledWith('token', mockResponse.token);
      expect(storageSpy.setItem).toHaveBeenCalledWith('user', mockResponse.user);
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.auth.login}`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(loginData);
    req.flush(mockResponse);
  });

  // Ajoutez d'autres tests selon les besoins...
});
