import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HikeCardComponent } from '../hike-card/hike-card.component';
import { GetHikesUseCase } from '../../../application/usescases/hikes/getHikes.usecases';
import { Hike } from '../../../domain/models/hike.model';
import {ImageService} from '../../../infrastructure/services/image.service';

@Component({
  selector: 'app-home-hikes-section',
  standalone: true,
  imports: [CommonModule, HikeCardComponent],
  template: `
    <section class="hikes-section">
      <div class="container">
        <div class="section-header">
          <h2>Les derniers parcours</h2>
          <button class="filter-button">Filter</button>
        </div>
        <app-hike-card [hikes]="limitedHikes" [isHomePage]="true"></app-hike-card>
      </div>
    </section>
  `,
  styles: [`
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    h2 {
      font-size: 2rem;
      color: var(--color-primary);
    }

    .filter-button {
      padding: 0.5rem 1rem;
      border-radius: 4px;
      background: var(--color-secondary);
      color: white;
      border: none;
      cursor: pointer;
    }
  `]
})
export class HomeHikesSectionComponent implements OnInit {
  limitedHikes: Hike[] = [];

  constructor(private getHikesUseCase: GetHikesUseCase,
              private imageService: ImageService
  ) {}

  ngOnInit(): void {
    this.loadRecentHikes();
  }

  private async loadRecentHikes(): Promise<void> {
    try {
      this.getHikesUseCase.execute().subscribe(
        (allHikes: Hike[]) => {
          this.limitedHikes = allHikes.slice(0, 8).map(hike => {
            return {
              ...hike,
              imageUrl: this.imageService.getRandomImage()
            };
          })
        },
        error => {
          console.error('Error loading recent hikes:', error);
        }
      );
    } catch (error) {
      console.error('Error loading recent hikes:', error);
    }
  }
}
