import {Component, OnInit} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../infrastructure';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
     <div class="auth-container">
      <div class="auth-card">
        <div class="auth-content">
          <div class="auth-header">
            <h1>Connexion</h1>
            <p>Bienvenue sur RandoTrack</p>
          </div>

          <form class="auth-form" (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label for="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                [(ngModel)]="email"
                placeholder="exemple@email.com"
                required>
            </div>

            <div class="form-group">
              <label for="password">Mot de passe</label>
              <input
                type="password"
                id="password"
                name="password"
                [(ngModel)]="password"
                placeholder="Votre mot de passe"
                required>
            </div>

            <div class="form-options">
              <label class="remember-me">
                <input type="checkbox" [(ngModel)]="rememberMe" name="rememberMe">
                <span>Se souvenir de moi</span>
              </label>
              <a href="#" class="forgot-password">Mot de passe oublié ?</a>
            </div>

            <button type="submit" class="btn-primary">Se connecter</button>
          </form>

          <div class="auth-footer">
            <p>Pas encore de compte ?</p>
            <a routerLink="/register" class="btn-secondary">S'inscrire</a>
          </div>
        </div>

        <div class="auth-image">
          <div class="diagonal-container">
            <img src="https://images.unsplash.com/photo-1551632811-561732d1e306"
                alt="Randonnée en montagne">
            <div class="gradient-overlay"></div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./auth.component.scss']
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit() {
    window.scrollTo(0, 0);
  }

  onSubmit(): void {
    const credentials = { email: this.email, password: this.password };
    console.log('Connexion', credentials);
    this.authService.login(credentials).subscribe({
      next: (response) => {
        console.log('Connexion réussie:', response);
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Erreur de connexion:', err);
        alert('Email ou mot de passe incorrect.');
      }
    });
  }
}
