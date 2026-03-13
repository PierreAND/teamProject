import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HTTP_INTERCEPTORS, HttpClient } from '@angular/common/http';
import { ApiInterceptor } from './api.interceptor';

describe('ApiInterceptor', () => {
  let httpMock: HttpTestingController;
  let httpClient: HttpClient;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        {
          provide: HTTP_INTERCEPTORS,
          useClass: ApiInterceptor,
          multi: true
        }
      ]
    });

    httpClient = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should add auth header when token exists', () => {
    const testToken = 'test-token';
    localStorage.setItem('token', testToken);

    httpClient.get('/test').subscribe();

    const req = httpMock.expectOne('/test');
    expect(req.request.headers.has('Authorization')).toBeTruthy();
    expect(req.request.headers.get('Authorization')).toBe(`Bearer ${testToken}`);
    req.flush({});
  });

  it('should not add auth header when token does not exist', () => {
    localStorage.removeItem('token');

    httpClient.get('/test').subscribe();

    const req = httpMock.expectOne('/test');
    expect(req.request.headers.has('Authorization')).toBeFalsy();
    req.flush({});
  });

  it('should pass through the request when no token is needed', () => {
    httpClient.get('/public').subscribe();

    const req = httpMock.expectOne('/public');
    expect(req.request.headers.has('Authorization')).toBeFalsy();
    req.flush({});
  });

  it('should handle request with malformed token', () => {
    localStorage.setItem('token', 'malformed-token');

    httpClient.get('/test').subscribe();

    const req = httpMock.expectOne('/test');
    expect(req.request.headers.get('Authorization')).toBe('Bearer malformed-token');
    req.flush({});
  });

  it('should handle request errors with token', (done) => {
    localStorage.setItem('token', 'test-token');

    httpClient.get('/error').subscribe({
      error: (error) => {
        expect(error.status).toBe(401);
        done();
      }
    });

    const req = httpMock.expectOne('/error');
    req.flush('Unauthorized', { status: 401, statusText: 'Unauthorized' });
  });
});
