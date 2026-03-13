import { Session } from './session.model';

describe('Session Model', () => {
  let session: Session;

  beforeEach(() => {
    session = {
      Id: 1,
      HikeId: 1,
      Title: 'Test Session',
      Description: 'Test Description',
      Date: new Date(),
      TimerStart: new Date(),
      TimerEnd: new Date(),
      Weather: 'Sunny',
      Distance: 5.5,
      UserId: 1,
      Rank: 1
    };
  });

  it('should create a session instance', () => {
    expect(session).toBeTruthy();
  });

  it('should have all required properties', () => {
    expect(session.Id).toBeDefined();
    expect(session.HikeId).toBeDefined();
    expect(session.Title).toBeDefined();
    expect(session.Description).toBeDefined();
    expect(session.Date).toBeDefined();
    expect(session.TimerStart).toBeDefined();
    expect(session.TimerEnd).toBeDefined();
    expect(session.Weather).toBeDefined();
    expect(session.Distance).toBeDefined();
    expect(session.UserId).toBeDefined();
    expect(session.Rank).toBeDefined();
  });

  it('should have correct property types', () => {
    expect(typeof session.Id).toBe('number');
    expect(typeof session.HikeId).toBe('number');
    expect(typeof session.Title).toBe('string');
    expect(typeof session.Description).toBe('string');
    expect(session.Date instanceof Date).toBeTruthy();
    expect(session.TimerStart instanceof Date).toBeTruthy();
    expect(session.TimerEnd instanceof Date).toBeTruthy();
    expect(typeof session.Weather).toBe('string');
    expect(typeof session.Distance).toBe('number');
    expect(typeof session.UserId).toBe('number');
    expect(typeof session.Rank).toBe('number');
  });

  it('should have valid timer sequence', () => {
    expect(session.TimerEnd.getTime()).toBeGreaterThanOrEqual(session.TimerStart.getTime());
  });
});
