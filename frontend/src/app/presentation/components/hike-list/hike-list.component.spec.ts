import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HikeListComponent } from './hike-list.component';
import { RouterModule } from '@angular/router';
import { SessionService } from '../../../infrastructure/services/session.service';

describe('HikeListComponent', () => {
  let component: HikeListComponent;
  let fixture: ComponentFixture<HikeListComponent>;
  let mockSessionService: jasmine.SpyObj<SessionService>;

  beforeEach(async () => {
    mockSessionService = jasmine.createSpyObj('SessionService', ['getUserSessions']);
    mockSessionService.getUserSessions.and.returnValue(Promise.resolve([]));

    await TestBed.configureTestingModule({
      imports: [HikeListComponent, RouterModule.forRoot([])],
      providers: [
        { provide: SessionService, useValue: mockSessionService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HikeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load sessions on init', async () => {
    const testSessions = [
      {
        Id: 1,
        Title: 'Test Session',
        Description: 'Test Description',
        Path: 'test/path',
        Localisation: 'Test Location',
        UserId: 1,
        Distance: 10.5,
        Elevation: 100,
        CreatedAt: new Date(),
        UpdatedAt: new Date()
      }
    ];

    mockSessionService.getUserSessions.and.returnValue(Promise.resolve(testSessions));
    await component.ngOnInit();
    expect(component.sessions).toEqual(testSessions);
  });

  it('should handle empty sessions', async () => {
    mockSessionService.getUserSessions.and.returnValue(Promise.resolve([]));
    await component.ngOnInit();
    expect(component.sessions.length).toBe(0);
  });
});
