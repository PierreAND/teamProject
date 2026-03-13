import { User } from './user.model';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  passwordConfirmation: string;
  pseudo: string;
  city: string;
}

export type AuthResponse = User
