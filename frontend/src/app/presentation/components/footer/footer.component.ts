import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <h3>RandoTrack</h3>
            <p>Explorez la nature avec confiance</p>
          </div>
          
          <div class="footer-links">
            <div class="link-group">
              <h4>Navigation</h4>
              <a routerLink="/">Accueil</a>
              <a routerLink="/parcours">Parcours</a>
              <a routerLink="/list">Sessions</a>
            </div>
            
            <div class="link-group">
              <h4>À propos</h4>
              <a href="#">Notre équipe</a>
              <a href="#">Contact</a>
              <a href="#">Blog</a>
            </div>
            
            <div class="link-group">
              <h4>Légal</h4>
              <a href="#">Conditions d'utilisation</a>
              <a href="#">Politique de confidentialité</a>
              <a href="#">Mentions légales</a>
            </div>
          </div>
          
          <div class="footer-social">
            <h4>Suivez-nous</h4>
            <div class="social-links">
              <a href="#" class="social-link">
                <i class="fa-brands fa-x-twitter"></i>
              </a>
              <a href="#" class="social-link">
                <i class="fa-brands fa-instagram"></i>
              </a>
              <a href="#" class="social-link">
                <i class="fa-brands fa-linkedin-in"></i>
              </a>
            </div>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; 2024 RandoTrack. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  `,
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {} 