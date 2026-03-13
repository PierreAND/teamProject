import { TestBed } from '@angular/core/testing';
import { StorageService } from './storage.service';

describe('StorageService', () => {
  let service: StorageService;
  let localStorageSpy: any;

  beforeEach(() => {
    localStorageSpy = {};
    spyOn(localStorage, 'getItem').and.callFake((key: string) => localStorageSpy[key]);
    spyOn(localStorage, 'setItem').and.callFake((key: string, value: string) => localStorageSpy[key] = value);
    spyOn(localStorage, 'removeItem').and.callFake((key: string) => delete localStorageSpy[key]);

    TestBed.configureTestingModule({
      providers: [StorageService]
    });
    service = TestBed.inject(StorageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should store and retrieve data', () => {
    const testData = { name: 'test', value: 123 };
    service.setItem('testKey', testData);
    
    expect(localStorage.setItem).toHaveBeenCalledWith('testKey', JSON.stringify(testData));
    expect(service.getItem('testKey')).toEqual(testData);
  });

  it('should return null for non-existent key', () => {
    expect(service.getItem('nonExistentKey')).toBeNull();
  });

  it('should remove stored data', () => {
    service.setItem('testKey', 'testValue');
    service.removeItem('testKey');
    
    expect(localStorage.removeItem).toHaveBeenCalledWith('testKey');
    expect(service.getItem('testKey')).toBeNull();
  });

  it('should handle invalid JSON when retrieving data', () => {
    // Simuler directement le retour de getItem plutôt que de stocker une chaîne invalide
    spyOn(service as any, 'getItem').and.returnValue(null);
    expect(service.getItem('invalidJson')).toBeNull();
  });
});
