import { User } from './user.model';

describe('User Model', () => {
  let user: User;

  beforeEach(() => {
    user = {
      Id: 1,
      Firstname: 'John',
      Lastname: 'Doe',
      Email: 'john@example.com',
      Pseudo: 'johndoe',
      City: 'Test City',
      CreatedAt: new Date(),
      UpdatedAt: new Date()
    };
  });

  it('should create a user instance', () => {
    expect(user).toBeTruthy();
  });

  it('should have all required properties', () => {
    expect(user.Id).toBeDefined();
    expect(user.Firstname).toBeDefined();
    expect(user.Lastname).toBeDefined();
    expect(user.Email).toBeDefined();
    expect(user.Pseudo).toBeDefined();
    expect(user.City).toBeDefined();
    expect(user.CreatedAt).toBeDefined();
    expect(user.UpdatedAt).toBeDefined();
  });

  it('should have correct property types', () => {
    expect(typeof user.Id).toBe('number');
    expect(typeof user.Firstname).toBe('string');
    expect(typeof user.Lastname).toBe('string');
    expect(typeof user.Email).toBe('string');
    expect(typeof user.Pseudo).toBe('string');
    expect(typeof user.City).toBe('string');
    expect(user.CreatedAt instanceof Date).toBeTruthy();
    expect(user.UpdatedAt instanceof Date).toBeTruthy();
  });

  it('should have valid email format', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    expect(emailRegex.test(user.Email)).toBeTruthy();
  });
});
