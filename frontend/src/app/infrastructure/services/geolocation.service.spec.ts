import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { GeolocationService } from './geolocation.service';

describe('GeolocationService', () => {
  let service: GeolocationService;
  let mockGeolocation: any;

  beforeEach(() => {
    mockGeolocation = {
      getCurrentPosition: jasmine.createSpy('getCurrentPosition'),
      watchPosition: jasmine.createSpy('watchPosition'),
      clearWatch: jasmine.createSpy('clearWatch')
    };

    // Mock the navigator.geolocation using Object.defineProperty
    Object.defineProperty(navigator, 'geolocation', {
      value: mockGeolocation,
      configurable: true
    });

    TestBed.configureTestingModule({
      providers: [GeolocationService]
    });
    service = TestBed.inject(GeolocationService);
  });

  afterEach(() => {
    // Restore original geolocation
    Object.defineProperty(navigator, 'geolocation', {
      value: undefined,
      configurable: true
    });
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get current position', (done) => {
    const mockPosition = {
      coords: {
        latitude: 48.8566,
        longitude: 2.3522,
        accuracy: 0,
        altitude: null,
        altitudeAccuracy: null,
        heading: null,
        speed: null
      },
      timestamp: Date.now()
    };

    mockGeolocation.getCurrentPosition.and.callFake((success: any) => {
      success(mockPosition);
    });

    service.getCurrentPosition().subscribe(position => {
      expect(position).toEqual(mockPosition);
      done();
    });
  });

  it('should watch position changes', fakeAsync(() => {
    const mockPosition = {
      coords: {
        latitude: 48.8566,
        longitude: 2.3522,
        accuracy: 0,
        altitude: null,
        altitudeAccuracy: null,
        heading: null,
        speed: null
      },
      timestamp: Date.now()
    };

    mockGeolocation.watchPosition.and.callFake((success: any) => {
      success(mockPosition);
      return 123; // watchId
    });

    let receivedPosition: GeolocationPosition | undefined;
    service.watchPosition().subscribe(position => {
      receivedPosition = position;
    });

    tick();
    expect(receivedPosition).toEqual(mockPosition);
    expect(mockGeolocation.watchPosition).toHaveBeenCalled();
  }));

  it('should handle geolocation errors', (done) => {
    const mockError = {
      code: 1,
      message: 'User denied geolocation'
    };

    mockGeolocation.getCurrentPosition.and.callFake((success: any, error: any) => {
      error(mockError);
    });

    service.getCurrentPosition().subscribe({
      error: (err) => {
        expect(err).toEqual(mockError);
        done();
      }
    });
  });
});
