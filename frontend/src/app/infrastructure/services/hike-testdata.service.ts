import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { HikeRepository } from '../../domain/repositories/hike.repository';
import { Hike } from '../../domain/models/hike.model';
import { Provider } from '@angular/core';
import { HIKE_REPOSITORY_TOKEN } from '../../domain/repositories/hike.repository';

@Injectable({
  providedIn: 'root'
})
export class HikeTestDataService implements HikeRepository {
  private hikes: Hike[] = [
    {
      Id: 1,
      Title: 'Mountain Trail',
      Description: 'Beautiful mountain trail with scenic views',
      Distance: 12.5,
      Elevation: 450,
      Location: 'Alps',
      Image: 'https://images.unsplash.com/photo-1551632811-561732d1e306',
      CreatedAt: new Date('2024-01-15'),
      UpdatedAt: new Date('2024-01-15'),
    },
    {
      Id: 2,
      Title: 'City Park Loop',
      Description: 'A relaxing walk around the city park with plenty of shade and benches.',
      Distance: 2.5,
      Elevation: 10,
      Location: 'Urban Park',
      Image: 'https://images.unsplash.com/photo-1682687982501-1e58ab814714',
      CreatedAt: new Date('2024-05-20'),
      UpdatedAt: new Date('2024-06-10')
    },
    {
      Id: 3,
      Title: 'Paris Night Walk',
      Description: 'Start to the montparnass train station, reach Canal St Martin.',
      Distance: 7.5,
      Elevation: 10,
      Location: 'Pernety',
      Image: 'https://images.unsplash.com/photo-1682687982501-1e58ab814714',
      CreatedAt: new Date('2024-05-20'),
      UpdatedAt: new Date('2024-06-10')
    },
    {
      Id: 4,
      Title: 'Coastal Path',
      Description: 'Magnificent coastal walk with ocean views',
      Distance: 8.3,
      Elevation: 150,
      Location: 'Brittany Coast',
      Image: 'https://images.unsplash.com/photo-1682687982185-531c9738a2ed',
      CreatedAt: new Date('2024-02-15'),
      UpdatedAt: new Date('2024-02-15')
    },
    {
      Id: 5,
      Title: 'Forest Adventure',
      Description: 'Dense forest trail with diverse wildlife',
      Distance: 15.2,
      Elevation: 300,
      Location: 'Black Forest',
      Image: 'https://images.unsplash.com/photo-1682687981907-170c9049e82e',
      CreatedAt: new Date('2024-03-01'),
      UpdatedAt: new Date('2024-03-01')
    },
    {
      Id: 6,
      Title: 'Lake Circuit',
      Description: 'Peaceful walk around the lake',
      Distance: 5.7,
      Elevation: 50,
      Location: 'Lake District',
      Image: 'https://images.unsplash.com/photo-1682687981715-fa2ff72bd87c',
      CreatedAt: new Date('2024-03-10'),
      UpdatedAt: new Date('2024-03-10')
    },
    {
      Id: 7,
      Title: 'Mountain Peak Challenge',
      Description: 'Challenging climb to the summit',
      Distance: 18.5,
      Elevation: 1200,
      Location: 'Mont Blanc',
      Image: 'https://images.unsplash.com/photo-1682687981922-7b55dbb30892',
      CreatedAt: new Date('2024-04-01'),
      UpdatedAt: new Date('2024-04-01')
    },
    {
      Id: 8,
      Title: 'Valley Trail',
      Description: 'Scenic valley route with river views',
      Distance: 9.8,
      Elevation: 200,
      Location: 'Loire Valley',
      Image: 'https://images.unsplash.com/photo-1682687981630-cefe9cd73072',
      CreatedAt: new Date('2024-04-15'),
      UpdatedAt: new Date('2024-04-15')
    },
    {
      Id: 9,
      Title: 'Vineyard Route',
      Description: 'Walk through historic vineyards and wine country',
      Distance: 11.3,
      Elevation: 250,
      Location: 'Bordeaux Region',
      Image: 'https://images.unsplash.com/photo-1682687981937-c2730be69015',
      CreatedAt: new Date('2024-01-20'),
      UpdatedAt: new Date('2024-01-20')
    },
    {
      Id: 10,
      Title: 'Alpine Meadows',
      Description: 'High altitude trail through flowering meadows',
      Distance: 13.7,
      Elevation: 800,
      Location: 'French Alps',
      Image: 'https://images.unsplash.com/photo-1682687982502-b05f0565753a',
      CreatedAt: new Date('2024-02-01'),
      UpdatedAt: new Date('2024-02-01')
    },
    {
      Id: 11,
      Title: 'Historic Village Trail',
      Description: 'Connect multiple medieval villages',
      Distance: 16.4,
      Elevation: 400,
      Location: 'Dordogne',
      Image: 'https://images.unsplash.com/photo-1682687981880-d3b3f95b4b82',
      CreatedAt: new Date('2024-02-10'),
      UpdatedAt: new Date('2024-02-10')
    },
    {
      Id: 12,
      Title: 'Mediterranean Coast',
      Description: 'Stunning coastal path with beach access',
      Distance: 10.2,
      Elevation: 180,
      Location: 'Côte d\'Azur',
      Image: 'https://images.unsplash.com/photo-1682687981825-d1a3cd05d7e9',
      CreatedAt: new Date('2024-03-05'),
      UpdatedAt: new Date('2024-03-05')
    },
    {
      Id: 13,
      Title: 'Volcano Circuit',
      Description: 'Loop around ancient volcanic craters',
      Distance: 14.8,
      Elevation: 600,
      Location: 'Auvergne',
      Image: 'https://images.unsplash.com/photo-1682687981819-3c2663ce915d',
      CreatedAt: new Date('2024-03-20'),
      UpdatedAt: new Date('2024-03-20')
    },
    {
      Id: 14,
      Title: 'River Valley Trek',
      Description: 'Follow the meandering river through the valley',
      Distance: 12.6,
      Elevation: 280,
      Location: 'Rhône Valley',
      Image: 'https://images.unsplash.com/photo-1682687981920-7e93d183f4a9',
      CreatedAt: new Date('2024-04-05'),
      UpdatedAt: new Date('2024-04-05')
    },
    {
      Id: 15,
      Title: 'Mountain Lakes Trail',
      Description: 'Connect multiple alpine lakes',
      Distance: 19.2,
      Elevation: 950,
      Location: 'Pyrenees',
      Image: 'https://images.unsplash.com/photo-1682687981910-c9d964474ff1',
      CreatedAt: new Date('2024-04-20'),
      UpdatedAt: new Date('2024-04-20')
    }
  ];

  getAllHikes(): Observable<Hike[]> {
    return of(this.hikes);
  }

  getHikeById(Id: number): Observable<Hike | undefined> {
    const hike = this.hikes.find(h => h.Id === Id);
    return of(hike);
  }

  createHike(hike: Hike): Observable<Hike> {
    this.hikes.push(hike);
    return of(hike);
  }

  updateHike(Id: number, hike: Hike): Observable<Hike> {
    const index = this.hikes.findIndex(h => h.Id === Id);
    if (index !== -1) {
      this.hikes[index] = { ...this.hikes[index], ...hike };
      return of(this.hikes[index]);
    }
    throw new Error('Hike not found');
  }

  deleteHike(Id: number): Observable<void> {
    this.hikes = this.hikes.filter(h => h.Id !== Id);
    return of(void 0);
  }
}

export const HIKE_FAKE_SERVICE_PROVIDER: Provider = {
  provide: 'HIKE_REPOSITORY_TOKEN',
  useClass: HikeTestDataService
};
