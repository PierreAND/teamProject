import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="carousel-container">
      <div class="main-image">
        <div class="diagonal-container">
          <img [src]="currentImage" [alt]="'Image ' + (currentIndex + 1)">
        </div>
      </div>
      <div class="thumbnails-row">
        <div *ngFor="let image of images; let i = index" 
             class="thumbnail" 
             [class.active]="i === currentIndex"
             (click)="selectImage(i)">
          <img [src]="image" [alt]="'Thumbnail ' + (i + 1)">
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./carousel.component.scss']
})
export class CarouselComponent {
  @Input() images: string[] = [
    'https://images.unsplash.com/photo-1551632811-561732d1e306',
    'https://images.unsplash.com/photo-1527856263669-12c3a0af2aa6',
    'https://images.unsplash.com/photo-1533240332313-0db49b459ad6',
    'https://images.unsplash.com/photo-1682687982501-1e58ab814714'
  ];
  
  currentIndex = 0;

  get currentImage(): string {
    return this.images[this.currentIndex];
  }

  selectImage(index: number): void {
    this.currentIndex = index;
  }
} 