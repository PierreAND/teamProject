import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ImageService {
     imageUrls: string[] = [
        '/desert.png',
        '/foret.png',
        '/mer.png',
        '/plage.png',
        '/ville.png',
        '/rocher.png',
        '/montagne.png',
        '/people1.png',
        '/people2.png',
        '/people3.png',
        '/people4.png',
        '/people5.png',
        '/people6.png',
        '/people7.png'
      ];

  constructor() {}


  getRandomImage(): string {
    const randomIndex = Math.floor(Math.random() * this.imageUrls.length);
    return this.imageUrls[randomIndex];
  }


  getAllImages(): string[] {
    return this.imageUrls;
  }
}