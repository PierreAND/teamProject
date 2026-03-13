import { Comment } from './comment.model';

describe('Comment Model', () => {
  let comment: Comment;

  beforeEach(() => {
    comment = {
      Id: 1,
      Content: 'Test comment',
      UserId: 1,
      HikeId: 1,
      CreatedAt: new Date(),
      UpdatedAt: new Date(),
      User: {
        Pseudo: 'testuser'
      }
    };
  });

  it('should create a comment instance', () => {
    expect(comment).toBeTruthy();
  });

  it('should have all required properties', () => {
    expect(comment.Id).toBeDefined();
    expect(comment.Content).toBeDefined();
    expect(comment.UserId).toBeDefined();
    expect(comment.HikeId).toBeDefined();
    expect(comment.CreatedAt).toBeDefined();
    expect(comment.UpdatedAt).toBeDefined();
  });

  it('should have correct property types', () => {
    expect(typeof comment.Id).toBe('number');
    expect(typeof comment.Content).toBe('string');
    expect(typeof comment.UserId).toBe('number');
    expect(typeof comment.HikeId).toBe('number');
    expect(comment.CreatedAt instanceof Date).toBeTruthy();
    expect(comment.UpdatedAt instanceof Date).toBeTruthy();
  });

  it('should optionally include User information', () => {
    expect(comment.User).toBeDefined();
    expect(typeof comment.User?.Pseudo).toBe('string');
  });
});
