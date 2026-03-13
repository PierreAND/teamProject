import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LeafletModule } from '@bluehalo/ngx-leaflet';
import * as L from 'leaflet';
import {featureGroup, FeatureGroup, MapOptions} from 'leaflet';
import { ChartModule } from 'primeng/chart';
import { Session } from '../../../domain/models/session.model';
import { mapOptions } from '../map/map.config';
import { GetSessionByIdUseCase } from '../../../application/session/getSessionById.useCase';
import {GetHikeByIdUseCase} from '../../../application/usescases/hikes/getHikeById.usecase';
import {Hike} from '../../../domain/models/hike.model';
import {LoadingService} from '../../../infrastructure/services/loading.service';

@Component({
  selector: 'app-detail-session',
  standalone: true,
  imports: [
    CommonModule,
    LeafletModule,
    ChartModule
  ],
  templateUrl: './detail-session.component.html',
  styleUrls: ['./detail-session.component.scss']
})
export class DetailSessionComponent implements OnInit {
  session?: Session;
  mapOptions!: MapOptions;
  map!: L.Map;
  chartData: any = null;
  options: any;
  drawSessionPath: FeatureGroup = featureGroup();
  currentSessionPath: [number, number][][] = [];
  hikeId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private getSessionByIdUseCase: GetSessionByIdUseCase,
    private getSessionHikeUseCase: GetHikeByIdUseCase,
    private loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    this.mapOptions = mapOptions;
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadSession(parseInt(id, 10));
    }
  }

  drawRoute(latLngs: [number, number][]) {
    const routeLine = L.polyline(latLngs, { color: 'grey' }).addTo(this.map);
  }

  private loadSession(id: number): void {
    this.loadingService.setSessionDetailLoading(true);
    this.getSessionByIdUseCase.execute(id).subscribe({
      next: (session) => {
        this.loadingService.setSessionDetailLoading(false);
        this.session = session;
        this.getSessionDuration()
       /* this.getSessionHikeUseCase.execute(this.session.hikeId!).subscribe(
          (hike:  Hike) => {
            console.log('Hike loaded:', hike);
            this.drawRoute(hike.path!.path);
          }
        )*/
      },
      error: (error) => {
        console.error('Error loading session:', error);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  mapReady(map: L.Map): void {
    this.map = map;
    this.map.addLayer(this.drawSessionPath);
    this.getSessionHikeUseCase.execute(this.session!.hikeId!).subscribe(
      (hike:  Hike) => {
        this.currentSessionPath = hike.path!.path;
        this.drawRoute(hike.path!.path);
        this.search()
      }
    )
    setTimeout(() => {
      this.map.invalidateSize();
    }, 0);
  }

  search(){
    this.map.setView([this.currentSessionPath[0][0][0],this.currentSessionPath[0][0][1]], 20);

  }

  getSessionDuration(){
    // Convertir les timestamps en objets Date
    const start = new Date(this.session!.timerStart);
    const end = new Date(this.session!.timerEnd);

    // Calculer la différence en millisecondes
    const diffInMs = end.getTime() - start.getTime();

    // Convertir en heures, minutes et secondes
    const hours = Math.floor(diffInMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diffInMs % (1000 * 60)) / 1000);

    // Ajouter un zéro devant les valeurs inférieures à 10 pour le format HH:mm:ss
    const pad = (n: number) => n.toString().padStart(2, '0');

    // Retourner la durée formatée
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;

  }

}
