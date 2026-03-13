import { Like } from './like.model';

describe('Like Model', () => {
  let like: Like;

  beforeEach(() => {
    like = {
      Id: 1,
      UserId: 1,
      HikeId: 1
    };
  });

  it('should create a like instance', () => {
    expect(like).toBeTruthy();
  });

  it('should have all required properties', () => {
    expect(like.Id).toBeDefined();
    expect(like.UserId).toBeDefined();
    expect(like.HikeId).toBeDefined();
  });

  it('should have correct property types', () => {
    expect(typeof like.Id).toBe('number');
    expect(typeof like.UserId).toBe('number');
    expect(typeof like.HikeId).toBe('number');
  });
});
