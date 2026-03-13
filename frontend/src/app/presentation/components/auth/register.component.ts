import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ApiService } from '../../../infrastructure';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div class="auth-content">
          <div class="auth-header">
            <h1>Inscription</h1>
            <p>Rejoignez la communauté RandoTrack</p>
          </div>

          <form class="auth-form" (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label for="firstName">Prénom</label>
              <input 
                type="text" 
                id="firstName" 
                name="firstName"
                [(ngModel)]="firstName"
                placeholder="Votre prénom"
                required>
            </div>

            <div class="form-group">
              <label for="lastName">Nom</label>
              <input 
                type="text" 
                id="lastName" 
                name="lastName"
                [(ngModel)]="lastName"
                placeholder="Votre nom"
                required>
            </div>

            <div class="form-group">
              <label for="pseudo">Pseudo</label>
              <input 
                type="text" 
                id="pseudo" 
                name="pseudo"
                [(ngModel)]="pseudo"
                placeholder="Votre pseudo"
                required>
            </div>

            <div class="form-group">
              <label for="city">Ville</label>
              <input 
                type="text" 
                id="city" 
                name="city"
                [(ngModel)]="city"
                placeholder="Votre ville"
                required>
            </div>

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

            <div class="form-group">
              <label for="confirmPassword">Confirmez le mot de passe</label>
              <input 
                type="password" 
                id="confirmPassword" 
                name="confirmPassword"
                [(ngModel)]="passwordConfirmation"
                placeholder="Confirmez votre mot de passe"
                required>
            </div>

            <button type="submit" class="btn-primary">S'inscrire</button>
          </form>

          <div class="auth-footer">
            <p>Déjà un compte ?</p>
            <a routerLink="/login" class="btn-secondary">Se connecter</a>
          </div>
        </div>

        <div class="auth-image">
          <div class="diagonal-container">
            <img src="https://images.unsplash.com/photo-1533240332313-0db49b459ad6" 
                 alt="Randonnée en montagne">
            <div class="gradient-overlay"></div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./auth.component.scss']
})
export class RegisterComponent {
  firstName: string = '';
  lastName: string = '';
  pseudo: string = '';
  city: string = '';
  email: string = '';
  password: string = '';
  passwordConfirmation: string = '';

  constructor(private apiService: ApiService, private router: Router) {}

  ngOnInit() {
    setTimeout(() => {
      window.scroll(0, 0);
    });
  }
  onSubmit(): void {
    
    if (this.password !== this.passwordConfirmation) {
      alert('Les mots de passe ne correspondent pas.');
      return;
    }

  
    const registerData = {
      firstName: this.firstName,
      lastName: this.lastName,
      pseudo: this.pseudo,
      city: this.city,
      email: this.email,
      password: this.password,
      passwordConfirmation: this.passwordConfirmation
    };


    this.apiService.register(registerData).subscribe({
      next: (response) => {
        console.log('Inscription réussie:', response);
        alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
        this.router.navigate(['/login']); 
      },
      error: (err) => {
        console.error('Erreur lors de l\'inscription:', err);
        alert('Une erreur est survenue. Veuillez réessayer.');
      }
    });
  }
}
