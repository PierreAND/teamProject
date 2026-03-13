import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { RegisterComponent } from './register.component';
import { AuthService } from '../../../infrastructure/services/auth.service';
import { User } from '../../../domain/models/user.model';
import { AuthResponse } from '../../../domain/models/auth.model';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let authService: jasmine.SpyObj<AuthService>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const authServiceSpy = jasmine.createSpyObj('AuthService', ['register']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [RegisterComponent, ReactiveFormsModule],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty form', () => {
    expect(component.registerForm.get('firstname')?.value).toBe('');
    expect(component.registerForm.get('lastname')?.value).toBe('');
    expect(component.registerForm.get('email')?.value).toBe('');
    expect(component.registerForm.get('pseudo')?.value).toBe('');
    expect(component.registerForm.get('city')?.value).toBe('');
    expect(component.registerForm.get('password')?.value).toBe('');
    expect(component.registerForm.get('passwordConfirmation')?.value).toBe('');
  });

  it('should validate required fields', () => {
    expect(component.registerForm.valid).toBeFalse();
    component.registerForm.controls['firstname'].setValue('John');
    component.registerForm.controls['lastname'].setValue('Doe');
    component.registerForm.controls['email'].setValue('john@example.com');
    component.registerForm.controls['pseudo'].setValue('johndoe');
    component.registerForm.controls['city'].setValue('Paris');
    component.registerForm.controls['password'].setValue('password123');
    component.registerForm.controls['passwordConfirmation'].setValue('password123');
    expect(component.registerForm.valid).toBeTrue();
  });

  it('should validate email format', () => {
    const emailControl = component.registerForm.controls['email'];
    emailControl.setValue('invalid-email');
    expect(emailControl.errors?.['email']).toBeTruthy();
    emailControl.setValue('valid@email.com');
    expect(emailControl.errors).toBeNull();
  });

  it('should validate password match', () => {
    component.registerForm.controls['password'].setValue('password123');
    component.registerForm.controls['passwordConfirmation'].setValue('different');
    expect(component.registerForm.errors?.['passwordMismatch']).toBeTruthy();
    component.registerForm.controls['passwordConfirmation'].setValue('password123');
    expect(component.registerForm.errors?.['passwordMismatch']).toBeFalsy();
  });

  it('should call register service on valid form submission', () => {
    const testUser: User = {
      Id: 1,
      Firstname: 'John',
      Lastname: 'Doe',
      Email: 'john@example.com',
      Pseudo: 'johndoe',
      City: 'Paris',
      CreatedAt: new Date(),
      UpdatedAt: new Date()
    };

    const mockResponse: AuthResponse = {
      user: testUser,
      token: 'test-token'
    };

    authService.register.and.returnValue(of(mockResponse));

    component.registerForm.patchValue({
      firstname: 'John',
      lastname: 'Doe',
      email: 'john@example.com',
      pseudo: 'johndoe',
      city: 'Paris',
      password: 'password123',
      passwordConfirmation: 'password123'
    });
    component.onSubmit();

    expect(authService.register).toHaveBeenCalledWith(component.registerForm.value);
    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });

  it('should handle registration error', () => {
    const errorMessage = 'Registration failed';
    authService.register.and.returnValue(throwError(() => new Error(errorMessage)));

    component.registerForm.patchValue({
      firstname: 'John',
      lastname: 'Doe',
      email: 'john@example.com',
      pseudo: 'johndoe',
      city: 'Paris',
      password: 'password123',
      passwordConfirmation: 'password123'
    });
    component.onSubmit();

    expect(component.error).toBe(errorMessage);
    expect(component.isLoading).toBeFalse();
  });
});
