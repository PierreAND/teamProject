import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { NavigationRepository } from '../../domain/repositories/navigation.repository';
import { Road } from '../../domain/models/road-model';
import { environment } from '../../../../environment';
import {marker, point} from 'leaflet';

@Injectable({
  providedIn: 'root',
})
export class OpenRouteServiceRepository implements NavigationRepository {
  private apiKey = environment.orsApiKey;
  private apiUrl = 'https://api.openrouteservice.org/v2/directions/foot-hiking';
  private elevationUrl = 'https://api.openrouteservice.org/elevation/line';

  constructor(private http: HttpClient) {}

  calculateRoute(startPoint: {lat: number, lng: number}, endPoint:  {lat: number, lng: number}): Observable<any> {
    const elevationUrl =`https://api.openrouteservice.org/v2/directions/foot-hiking/geojson`
    const body = {
      "coordinates": [
        [startPoint.lng, startPoint.lat],
        [endPoint.lng, endPoint.lat]
      ],
      "elevation": "true",
      "geometry_simplify": "true",
      "preference": "recommended",
      "units": 'm'
    };
    const headers = {
      Authorization: `${environment.orsApiKey}`,
    };
    return this.http.post<any>(elevationUrl, body, { headers }).pipe(
      map(res => {
        const coordinates = res.features[0].geometry.coordinates
        return {
          ascent: res.features[0].properties.ascent,
          descent: res.features[0].properties.descent,
          duration: res.features[0].properties.summary.duration,
          lastElevationPoint: coordinates[coordinates.length - 1][2],
          lastPointDistance: res.features[0].properties.summary.distance,
          latLngs: res.features[0].geometry.coordinates.map((point: [number, number, number]) => [point[1], point[0], point[2]]),
        }
      })
    )
  }

  searchPoint(point: string): Observable<any> {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(point)}`;
    return this.http.get(url).pipe(
      map ((res: any)=> {
        console.log(res)
        if(res.length > 0) {
          return {
            lat: res[0].lat,
            lon: res[0].lon
          }
        } else {
          return false
        }
      })
    )
  }

  reverseGeocode(lat: number, lon: number): Observable<any> {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;
    return this.http.get(url).pipe(
      map((res: any) => {
        if (res && res.address) {
          return {
            display_name: res.display_name, // Nom complet du lieu
            city: res.address.city || res.address.town || res.address.village,
            country: res.address.country
          };
        } else {
          return false; // Pas d'adresse trouvée
        }
      })
    );
  }

}
