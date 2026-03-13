import * as L from 'leaflet';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LeafletMapService {
  map!: L.Map;
  private markers: L.Marker[] = [];
  private routeLayer!: L.Polyline;

  initializeMap(mapId: string, center: L.LatLngExpression, zoom: number): void {
    this.map = L.map(mapId).setView(center, zoom);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(this.map);
    this.map.invalidateSize(); 
  }
  

  addMarker(position: L.LatLngExpression): void {
    const marker = L.marker(position).addTo(this.map);
    this.markers.push(marker);
  }

  drawRoute(route: [number, number][]): void {
    if (this.routeLayer) {
      this.map.removeLayer(this.routeLayer);
    }
   
    const leafletCoordinates = route.map(coord => [coord[1], coord[0]] as [number, number]);
    console.log('Drawing:', leafletCoordinates);
    this.routeLayer = L.polyline(leafletCoordinates, { color: 'blue' }).addTo(this.map);
    this.map.fitBounds(this.routeLayer.getBounds());
  }
}