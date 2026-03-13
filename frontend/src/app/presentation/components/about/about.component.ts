import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
})
export class AboutComponent {
  
  features = [
    {
      icon: '👤',
      title: 'Se connecter',
      description: 'Connectez-vous pour accéder à toutes les fonctionnalités.',
    },
    {
      icon: '➕',
      title: 'Créer un parcours',
      description: 'Ajoutez un nouveau parcours avec ses détails.',
    },
    {
      icon: '🌍',
      title: 'Explorer et découvrir',
      description: 'Explorez des parcours existants et enrichissez vos sessions.',
    },
    {
      icon: '📊',
      title: 'Accéder à vos sessions',
      description: 'Consultez vos sessions et analysez vos aventures.',
    },
  ];
}
