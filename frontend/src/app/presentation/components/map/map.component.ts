import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, signal, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { LeafletModule } from '@bluehalo/ngx-leaflet';
import { LeafletDrawModule } from '@bluehalo/ngx-leaflet-draw';
import * as L from "leaflet";
import { featureGroup, FeatureGroup, MapOptions, marker } from 'leaflet';
import { MenuItem, MessageService } from 'primeng/api';
import { Button, ButtonDirective } from 'primeng/button';
import { ChartModule } from 'primeng/chart';
import { DialogModule } from 'primeng/dialog';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { SplitButtonModule } from 'primeng/splitbutton';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { catchError, of, tap } from 'rxjs';
import { CreateHikeUseCase } from '../../../application/usescases/hikes/createHike.usecases';
import { GetHikeDataUseCase } from '../../../application/usescases/map/getHikeData.useCase';
import { SearchUseCase } from '../../../application/usescases/map/search.useCase';
import { NavigationRepository } from '../../../domain/repositories/navigation.repository';
import { OpenRouteServiceRepository } from '../../../infrastructure/repositories/openRouteRepository';
import { drawOptions, layersControlOptions, mapOptions, mapSettings, options } from './map.config';
import {ReverseSearchUseCase} from '../../../application/usescases/map/reverseSearch.useCase';
import { MapSettings } from '../../../domain/models/map-settings.model';




@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    LeafletModule,
    LeafletDrawModule,
    FormsModule,
    ChartModule,
    InputGroupModule,
    InputTextModule,
    ButtonDirective,
    ToolbarModule,
    Button,
    SplitButtonModule,
    ToastModule,
    DialogModule,
    ReactiveFormsModule,
    InputTextareaModule
  ],
  providers: [
    { provide: NavigationRepository, useClass: OpenRouteServiceRepository },
    MessageService,
  ],
})
export class MapComponent implements OnInit {
  @ViewChild('map') mapElement!: ElementRef;
  elevationPoints = signal<{ lastPointDistance: number; lastPointElevation: number }[]>([]);
  data = signal({});

    saveHikeForm!: FormGroup;

    items: MenuItem[] | undefined;
    visible: boolean = false;
    mapOptions!: MapOptions;
    layersControlOptions!: any;
    drawOptions!: any;
    drawnItems: FeatureGroup = featureGroup();
    cityName: string = "";
    options: any;
    map!: L.Map;
    mapDrawPoint: any[] = [];
    calculatedRoadPoint: any = [];
    pointDistanceFromStart = [0];

    hikeMetrics = {
      ascent: 0,
      descent: 0,
      duration: 0,
      distance: 0,
    }

  hikeMetricsHistory: {
    distance: number;
    ascent: number;
    descent: number;
    duration: number;
  }[] = [];

  mapSettings: MapSettings;
    constructor(
      private getHikeDataUseCase: GetHikeDataUseCase,
      private searchPointUseCase: SearchUseCase,
      private messageService: MessageService,
      private saveHikeUseCase: CreateHikeUseCase,
      private reverseGeocodeUseCase: ReverseSearchUseCase,
      private fb: FormBuilder,
    ) {
      this.mapSettings = mapSettings!;
      this.saveHikeForm = this.fb.group({
        title: new FormControl('', Validators.required),
        description: new FormControl('', Validators.required),
        distance: new FormControl('', Validators.required),
        elevation: new FormControl('', Validators.required),
        localisation: new FormControl('', Validators.required),
        path: new FormControl({}, Validators.required),
      });
    }

  ngOnInit() {
    this.options = options;
    this.initializeMapOptions();
  }

  private initializeMapOptions() {
    this.mapOptions = mapOptions!;
    this.drawOptions = drawOptions!;
    this.drawOptions.edit = {
      featureGroup: this.drawnItems!
    }
    this.layersControlOptions = layersControlOptions!;
  }

  mapReady(map: L.Map) {
    this.map = map;
    this.map.addLayer(this.drawnItems);
    this.map.on('draw:deleted', (e: any) => {
      this.resetMap();
    });
    this.map.on('draw:drawvertex', (e: any) => {
      const layers = e.layers.getLayers();
      if(layers.length < this.mapDrawPoint.length){
        this.deleteLastPoint();
      } else {
      const lastLayer = layers[layers.length - 1];  // Récupérer le dernier point ajouté
      const lastLatLng = lastLayer.getLatLng();  // O
      const copy = {lat: lastLatLng.lat, lng: lastLatLng.lng, id: null};
      this.mapDrawPoint.push(copy);
      console.log(this.mapDrawPoint)
      if(this.mapDrawPoint.length > 1) {
        this.getRoute();

        
      }
      }
    });
    this.setStartView();
  }

  deleteLastPoint(){
    this.mapDrawPoint.pop();
    this.calculatedRoadPoint.pop();
    this.drawnItems.clearLayers();
    this.drawRoute(this.calculatedRoadPoint);
    this.elevationPoints.update(points => {
      points.pop();
      return points;
    });
    this.pointDistanceFromStart.pop();
    this.deleteLastMetricsData();
    this.updateElevationChart();
  }

  deleteLastMetricsData() {
    const lastMetrics = this.hikeMetricsHistory.pop();
    if (lastMetrics) {
      this.hikeMetrics.ascent -= lastMetrics.ascent;
      this.hikeMetrics.descent -= lastMetrics.descent;
      this.hikeMetrics.duration -= lastMetrics.duration;
      this.hikeMetrics.distance -= lastMetrics.distance;
    }
  }

  resetMap() {
    this.mapDrawPoint = [];
    this.drawnItems.clearLayers();
    this.calculatedRoadPoint = [];
    this.elevationPoints.set([]);
    this.data.set({});
    this.hikeMetrics = {
      ascent: 0,
      descent: 0,
      duration: 0,
      distance: 0
    }
    this.saveHikeForm.reset();
  }

  updateElevationChart(){
    const label = this.elevationPoints().map((elevation: any) => { return elevation.lastPointDistance.toFixed(1) })
    const data = this.elevationPoints().map((elevation: any) => { return elevation.lastPointElevation })
    this.data.set({
      labels: label,
      datasets: [
        {
          label: 'altitude',
          data: data,
          fill: true,
          backgroundColor: 'rgba(108,209,98,0.26)',
          borderColor: '#5e8859',
          tension: 0.2
        }
      ]
    });
  }

  private updateHikeMetrics(result: any) {
    this.hikeMetrics.ascent += result.ascent;
    this.hikeMetrics.descent += result.descent;
    this.hikeMetrics.duration += result.duration;
    const lastPointDistance = this.pointDistanceFromStart[this.pointDistanceFromStart.length - 1] + result.lastPointDistance;
    this.hikeMetrics.distance = lastPointDistance;
    this.pointDistanceFromStart.push(lastPointDistance);
    this.hikeMetricsHistory.push({
      distance: result.lastPointDistance,
      ascent: result.ascent,
      descent: result.descent,
      duration: result.duration
    });
    return lastPointDistance
  }

  getRoute(){
    const lastPoint =  this.mapDrawPoint[this.mapDrawPoint.length - 1];
    const previousPoint = this.mapDrawPoint[this.mapDrawPoint.length - 2];
    this.getHikeDataUseCase.execute(previousPoint, lastPoint).subscribe((result: any) => {
      
      const updatedMetrics = this.updateHikeMetrics(result);
    
      this.elevationPoints.update(points => {
       
        
        
        return [
          ...points,
          {lastPointDistance: updatedMetrics, lastPointElevation: result.lastElevationPoint}
        ]
      })
      console.log(updatedMetrics)
      console.log(result)
      this.calculatedRoadPoint.push(result.latLngs);
      console.log(this.calculatedRoadPoint)
      this.drawRoute(this.calculatedRoadPoint);
      this.updateElevationChart();
    });
  }

  drawRoute(latLngs: [number, number][]) {
    const routeLine = L.polyline(latLngs, { color: 'blue' }).addTo(this.map);
    this.drawnItems.addLayer(routeLine);
  }

  search(){
      this.searchPointUseCase.execute(this.mapSettings.searchQuery).subscribe((result: {lat: number, lon: number}) => {
        if(result){
          this.map.setView([result.lat, result.lon], 20);
          const locationMarker = marker([result.lat, result.lon]).addTo(this.map);
        } else {
          this.showInfo('info', 'Info', 'Lieu introuvable. Essayez avec un autre nom.');
        }
      });
  }

  convertSecondsToTime(seconds: number): string {
    seconds = Math.max(seconds, 0);
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = minutes.toString().padStart(2, '0');
    return `${formattedHours}:${formattedMinutes}`;
  }

  openSaveModal(){
      this.visible = true;
  }

  saveHike(){
    this.getStartPointLocation().subscribe((result: any) => {
      if(this.mapDrawPoint.length === 0){
        this.showInfo('warn', 'Erreur', 'Veuillez dessiner un itinéraire');
      }
      this.saveHikeForm.patchValue({
        distance: this.hikeMetrics.distance.toFixed(2),
        elevation: this.hikeMetrics.ascent.toFixed(2),
        localisation: result.city,
        path: {
          path: this.calculatedRoadPoint,
          chart: this.elevationPoints(),
        }
      });
      if(this.saveHikeForm.valid){
        this.saveHikeUseCase.execute(this.saveHikeForm.value).pipe(
          tap(()=> {
            this.showInfo('success', 'Succès', 'Randonnée enregistrée avec succès');
            this.visible = false;
          }),
          catchError((error) => {
            this.showInfo('error', 'Erreur', 'Erreur lors de l\'enregistrement de la randonnée');
            this.visible = false;
            return of(error);
          })
        ).subscribe();
      } else {
        this.showInfo('warn', 'Erreur', 'Veuillez remplir tous les champs');
      }

    });

  }

  setStartView() {
    const parisCoordinates: [number, number] = [48.8566, 2.3522]; // Typé explicitement
    this.map.setView(parisCoordinates, 5); // Le zoom de 20 peut être ajusté
  }

  getStartPointLocation() {
      return this.reverseGeocodeUseCase.execute(this.mapDrawPoint[0].lat, this.mapDrawPoint[0].lng)
  }

  showInfo(severity: string, summary: string, detail: string) {
    this.messageService.add({ severity: severity, summary: summary, detail: detail });
  }
  }



