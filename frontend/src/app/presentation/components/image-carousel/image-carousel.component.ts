import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-carousel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="carousel">
      <div class="main-image">
        <div class="diagonal-container">
          <img [src]="selectedImage" alt="Selected image">
          <div class="gradient-overlay"></div>
        </div>
      </div>
      <div class="thumbnails">
        <div *ngFor="let image of images; let i = index" 
             class="thumbnail" 
             [class.active]="i === selectedIndex"
             (click)="selectImage(i)">
          <img [src]="image" [alt]="'Image ' + (i + 1)">
        </div>
      </div>
    </div>
  `,
  styles: [`
    .carousel {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      height: 100%;
      width: 100%;
    }

    .main-image {
      flex: 1;
      position: relative;
      overflow: hidden;
      border-radius: 8px;
      min-height: 300px;

      .diagonal-container {
        position: absolute;
        inset: 0;
        clip-path: polygon(0 100%, 95% 90%, 100% 90%, 100% 100%);
        z-index: 1;
      }
    }

    .thumbnails {
      display: flex;
      gap: 0.75rem;
      padding: 0.5rem;
      overflow-x: auto;
      background: rgba(255, 255, 255, 0.9);
      border-radius: 8px;
      scrollbar-width: thin;
      
      &::-webkit-scrollbar {
        height: 4px;
      }

      &::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.1);
        border-radius: 2px;
      }

      &::-webkit-scrollbar-thumb {
        background: rgba(0, 0, 0, 0.2);
        border-radius: 2px;
      }
    }

    .thumbnail {
      width: 80px;
      height: 60px;
      border-radius: 4px;
      overflow: hidden;
      cursor: pointer;
      opacity: 0.7;
      transition: all 0.2s ease;
      flex-shrink: 0;
      border: 2px solid transparent;

      &:hover {
        opacity: 0.9;
      }

      &.active {
        opacity: 1;
        border-color: #53917E;
      }

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  `]
})
export class ImageCarouselComponent {
  @Input() images: string[] = [];
  selectedIndex = 0;

  get selectedImage(): string {
    return this.images[this.selectedIndex];
  }

  selectImage(index: number): void {
    this.selectedIndex = index;
  }
} 