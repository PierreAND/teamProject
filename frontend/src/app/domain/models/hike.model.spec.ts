import { Hike, HikeValidator } from './hike.model';

describe('Hike Model', () => {
  let validHike: Hike;

  beforeEach(() => {
    validHike = {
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
  });

  describe('Model Structure', () => {
    it('should create a hike instance', () => {
      expect(validHike).toBeTruthy();
    });

    it('should have all required properties', () => {
      expect(validHike.Id).toBeDefined();
      expect(validHike.Title).toBeDefined();
      expect(validHike.Description).toBeDefined();
      expect(validHike.Path).toBeDefined();
      expect(validHike.Localisation).toBeDefined();
      expect(validHike.UserId).toBeDefined();
      expect(validHike.Distance).toBeDefined();
      expect(validHike.Elevation).toBeDefined();
      expect(validHike.CreatedAt).toBeDefined();
      expect(validHike.UpdatedAt).toBeDefined();
    });

    it('should have correct property types', () => {
      expect(typeof validHike.Id).toBe('number');
      expect(typeof validHike.Title).toBe('string');
      expect(typeof validHike.Description).toBe('string');
      expect(typeof validHike.Path).toBe('string');
      expect(typeof validHike.Localisation).toBe('string');
      expect(typeof validHike.UserId).toBe('number');
      expect(typeof validHike.Distance).toBe('number');
      expect(typeof validHike.Elevation).toBe('number');
      expect(validHike.CreatedAt instanceof Date).toBeTruthy();
      expect(validHike.UpdatedAt instanceof Date).toBeTruthy();
    });
  });

  describe('HikeValidator', () => {
    it('should validate a valid hike', () => {
      expect(HikeValidator.validate(validHike)).toBeTrue();
    });

    it('should reject negative distance', () => {
      validHike.Distance = -1;
      expect(HikeValidator.validate(validHike)).toBeFalse();
    });

    it('should reject negative elevation', () => {
      validHike.Elevation = -1;
      expect(HikeValidator.validate(validHike)).toBeFalse();
    });

    it('should reject empty title', () => {
      validHike.Title = '';
      expect(HikeValidator.validate(validHike)).toBeFalse();
    });

    it('should reject too long title', () => {
      validHike.Title = 'a'.repeat(101);
      expect(HikeValidator.validate(validHike)).toBeFalse();
    });

    it('should reject too long description', () => {
      validHike.Description = 'a'.repeat(1001);
      expect(HikeValidator.validate(validHike)).toBeFalse();
    });
  });
});
