import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ApiService } from './api.service';
import { API_CONFIG } from './api.config';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ApiService]
    });

    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should perform GET request', () => {
    const testData = { id: 1, name: 'test' };
    const endpoint = '/test';

    service.get(endpoint).subscribe(data => {
      expect(data).toEqual(testData);
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${endpoint}`);
    expect(req.request.method).toBe('GET');
    req.flush(testData);
  });

  it('should perform POST request', () => {
    const testData = { name: 'test' };
    const endpoint = '/test';

    service.post(endpoint, testData).subscribe(data => {
      expect(data).toEqual(testData);
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${endpoint}`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(testData);
    req.flush(testData);
  });

  it('should perform PUT request', () => {
    const testData = { id: 1, name: 'test' };
    const endpoint = '/test/1';

    service.put(endpoint, testData).subscribe(data => {
      expect(data).toEqual(testData);
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${endpoint}`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(testData);
    req.flush(testData);
  });

  it('should perform DELETE request', () => {
    const endpoint = '/test/1';

    service.delete(endpoint).subscribe(response => {
      expect(response).toBeNull();
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${endpoint}`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should handle error responses', (done) => {
    const endpoint = '/test';
    const errorResponse = {
      status: 404,
      statusText: 'Not Found'
    };

    service.get(endpoint).subscribe({
      error: (error) => {
        expect(error.status).toBe(404);
        done();
      }
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${endpoint}`);
    req.flush('Not found', errorResponse);
  });

  it('should handle network errors', (done) => {
    const endpoint = '/test';

    service.get(endpoint).subscribe({
      error: (error) => {
        expect(error.status).toBe(0);
        done();
      }
    });

    const req = httpMock.expectOne(`${API_CONFIG.baseUrl}${endpoint}`);
    req.error(new ErrorEvent('Network error'));
  });
});
