import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserProfileComponent } from './user-profile.component';
import { User } from '../../../domain/models/user.model';

describe('UserProfileComponent', () => {
  let component: UserProfileComponent;
  let fixture: ComponentFixture<UserProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserProfileComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(UserProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display user information', () => {
    const testUser: User = {
      Id: 1,
      Firstname: 'John',
      Lastname: 'Doe',
      Email: 'john@example.com',
      Pseudo: 'johndoe',
      City: 'Test City',
      CreatedAt: new Date(),
      UpdatedAt: new Date()
    };
    
    component.user = testUser;
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.user-name')?.textContent).toContain('John Doe');
    expect(compiled.querySelector('.user-pseudo')?.textContent).toContain('johndoe');
  });

  it('should handle empty user data', () => {
    component.user = undefined;
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.no-user')?.textContent).toContain('User not found');
  });
});
