import { ComponentFixture, TestBed, fakeAsync, tick, discardPeriodicTasks } from '@angular/core/testing';
import { SessionTrackerComponent } from './session-tracker.component';

describe('SessionTrackerComponent', () => {
  let component: SessionTrackerComponent;
  let fixture: ComponentFixture<SessionTrackerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SessionTrackerComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SessionTrackerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start timer', () => {
    component.startTimer();
    expect(component.isTracking).toBeTrue();
    expect(component.timerStart).toBeDefined();
    expect(component.timerEnd).toBeUndefined();
  });

  it('should stop timer', () => {
    component.startTimer();
    component.stopTimer();
    expect(component.isTracking).toBeFalse();
    expect(component.timerEnd).toBeDefined();
  });

  it('should reset timer', () => {
    component.startTimer();
    component.resetTimer();
    expect(component.timerStart).toBeUndefined();
    expect(component.timerEnd).toBeUndefined();
    expect(component.displayTime).toBe('0:00:00');
  });

  it('should update display time', fakeAsync(() => {
    // Créer une date fixe pour le test
    const baseTime = new Date(2024, 0, 1, 10, 0, 0);
    jasmine.clock().install();
    jasmine.clock().mockDate(baseTime);
    
    component.startTimer();
    component.timerStart = baseTime;
    
    // Avancer le temps de 2 secondes
    const endTime = new Date(baseTime.getTime() + 2000);
    jasmine.clock().mockDate(endTime);
    component.timerEnd = endTime;
    
    component.stopTimer();
    expect(component.displayTime).toBe('0:00:02');
    
    jasmine.clock().uninstall();
    discardPeriodicTasks();
  }));

  it('should cleanup subscription on destroy', () => {
    component.startTimer();
    const subscription = (component as any).timerSubscription;
    
    component.ngOnDestroy();
    expect(subscription.closed).toBeTrue();
  });

  it('should disable start button while tracking', () => {
    component.startTimer();
    fixture.detectChanges();
    
    const startButton = fixture.nativeElement.querySelector('button:nth-child(1)');
    expect(startButton.disabled).toBeTrue();
  });

  it('should disable stop button when not tracking', () => {
    fixture.detectChanges();
    
    const stopButton = fixture.nativeElement.querySelector('button:nth-child(2)');
    expect(stopButton.disabled).toBeTrue();
  });

  it('should disable reset button while tracking', () => {
    component.startTimer();
    fixture.detectChanges();
    
    const resetButton = fixture.nativeElement.querySelector('button:nth-child(3)');
    expect(resetButton.disabled).toBeTrue();
  });
});
