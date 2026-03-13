import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HomeHikesSectionComponent } from './home-hikes-section.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, HomeHikesSectionComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  // crotte
  features = [
    {
      title: 'Cartographie de vos itinéraires',
      description: 'Visualisez et planifiez vos randonnées avec précision',
      icon: '🗺️'
    },
    {
      title: 'Points d\'intérêt personnalisables',
      description: 'Marquez vos endroits favoris et points de repère',
      icon: '📍'
    },
    {
      title: 'Profils d\'altitude détaillés',
      description: 'Analysez le dénivelé et la difficulté de vos parcours',
      icon: '⛰️'
    }
  ];
}
