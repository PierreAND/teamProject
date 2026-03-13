import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LeafletModule } from '@bluehalo/ngx-leaflet';
import { LeafletDrawModule } from '@bluehalo/ngx-leaflet-draw';
import * as L from 'leaflet';
import { featureGroup, FeatureGroup, MapOptions } from 'leaflet';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Button } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import {ProgressSpinner, ProgressSpinnerModule} from 'primeng/progressspinner';
import { RatingModule } from 'primeng/rating';
import { SidebarModule } from 'primeng/sidebar';
import { ToastModule } from 'primeng/toast';
import {catchError, first, interval, of, Subscription, tap} from 'rxjs';
import { SaveSessionUseCase } from '../../../application/session/saveSession.useCase';
import { GetHikeByIdUseCase } from '../../../application/usescases/hikes/getHikeById.usecase';
import { SearchUseCase } from '../../../application/usescases/map/search.useCase';
import { mapOptions } from '../map/map.config';
import {AuthService} from '../../../infrastructure';


@Component({
  selector: 'app-session-tracker',
  standalone: true,
  imports: [
    CommonModule,
    ToastModule,
    Button,
    LeafletDrawModule,
    LeafletModule,
    SidebarModule,
    ConfirmDialogModule,
    DialogModule,
    InputTextModule,
    RatingModule,
    FormsModule,
    ReactiveFormsModule,
    InputTextareaModule,
    ProgressSpinnerModule,
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './session-tracker.component.html',
  styleUrls: ['./session-tracker.component.scss'],
})

export class SessionTrackerComponent implements OnDestroy, OnInit {
  saveSessionForm!: FormGroup;

  isLoading = true;
  currentHike!: any;
  currentHikeId = 0;
  mapOptions!: MapOptions;
  isTracking = false;
  drawnItems: FeatureGroup = featureGroup();
  drawSessionPath: FeatureGroup = featureGroup();
  markerGroup: L.LayerGroup = L.layerGroup();
  map!: L.Map;
  timerStart?: Date;
  timerEnd?: Date;
  displayTime = '0:00:00';
  displayMetrics = false;
  displaySaveSessionModal = false;
  userIsLocated = true;
  private timerSubscription?: Subscription;
  timerState = signal<'stop' | 'start' | 'pause'>('stop');
  elapsedTime = 0;
  headerMessage = {
    'stop': {
      message: 'Commencez votre session',
      img: '/jouer.png'
    },
    'start': {
      message: 'Vous êtes en pleine forme',
      img: '/motivation.png'
    },
    'pause': {
      message: 'Session en pause',
      img: '/cercle.png'
    }
  }
  currentSessionMetrics: {distance: number, elevation: number, speed: number, lastPosition: [number, number] | null, path: [number, number][]} = {
    distance: 0,
    elevation: 0,
    speed: 0,
    lastPosition:  null,
    path: []
  }
  markerIcon = L.icon({
    iconUrl: '/shadow.png',
    shadowUrl: '/marker.png',
    iconSize:     [38, 95], // size of the icon
    shadowSize:   [50, 64], // size of the shadow
    iconAnchor:   [22, 94], // point of the icon which will correspond to marker's location
    shadowAnchor: [4, 62],  // the same for the shadow
    popupAnchor:  [-3, -76] // point from which the popup should open relative to the iconAnchor
  });

  constructor(
    private searchPointUseCase: SearchUseCase,
    private confirmationService: ConfirmationService,
    private getHikeUseCase: GetHikeByIdUseCase,
    private saveSessionUseCase: SaveSessionUseCase,
    private messageService: MessageService,
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private route: ActivatedRoute
  ) {
    this.saveSessionForm = this.fb.group({
      description: new FormControl('', Validators.required),
      distance: new FormControl('', Validators.required),
      rank: new FormControl(0, Validators.required),
      timer_start: new FormControl(new Date(), Validators.required),
      timer_end: new FormControl(new Date(), Validators.required),
      hike_id: new FormControl(this.currentHikeId, Validators.required),
      date: new FormControl(new Date(), Validators.required),
    });
  }
  ngOnInit() {
    setTimeout(() => {
      window.scroll(0, 0);
    });
    this.route.params.subscribe((params) => {
      this.currentHikeId = params['id']
    });
    this.mapOptions = mapOptions!;
    this.getUserLocation();
    this.search();
  }

  startTimer() {
    if(!this.authService.isLogged()) {
      this.router.navigate(['/login']);
    } else {
      if (this.timerState() === 'stop') {
        this.elapsedTime = 0;
      }
      this.timerState.set('start');
      this.timerStart = new Date();
      this.startTimeUpdate();
      this.getUserLocation();
    }
  }

  stopTimerConfirmation(event: Event) {
    this.confirm1(event);
  }

  stopTimer() {
    this.timerState.set('stop');
    this.elapsedTime = 0;
    this.timerSubscription?.unsubscribe();
    this.updateDisplay();
    this.displaySaveSessionModal = true;
  }

  pauseTimer() {
    if (this.timerState() === 'start') {
      this.timerState.set('pause');
      this.elapsedTime += new Date().getTime() - (this.timerStart?.getTime() || 0);
      this.timerSubscription?.unsubscribe();
    }
  }

  resetTimer() {
    this.timerState.set('stop');
    this.elapsedTime = 0;
    this.timerSubscription?.unsubscribe();
    this.updateDisplay();
    this.resetMetrics();
  }

  startTimeUpdate() {
    this.timerSubscription = interval(1000).subscribe(() => {
      this.updateDisplay();
    });
  }

  updateDisplay() {
    this.displayTime = this.calculateDuration();
  }

  calculateDuration(): string {
    if(this.timerState() === 'stop') {
      return '0:00:00';
    }

    const now = new Date();
    const totalElapsed = this.elapsedTime + (this.timerStart ? now.getTime() - this.timerStart.getTime() : 0);

    const hours = Math.floor(totalElapsed / 3600000);
    const minutes = Math.floor((totalElapsed % 3600000) / 60000);
    const seconds = Math.floor((totalElapsed % 60000) / 1000);

    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  ngOnDestroy() {
    this.timerSubscription?.unsubscribe();
  }

  mapReady(map: L.Map) {
    this.map = map;
    this.map.addLayer(this.drawnItems);
    this.map.addLayer(this.markerGroup);
    this.map.addLayer(this.drawSessionPath);
    this.getHikeUseCase.execute(this.currentHikeId).subscribe((hike) => {
      this.isLoading = false;
      this.currentHike = hike;
  /*    this.search();*/
      this.drawRoute(this.currentHike.path.path);
    });
  }

  drawRoute(latLngs: [number, number][]) {
    const routeLine = L.polyline(latLngs, { color: 'grey' }).addTo(this.map);
  }

  drawSessionRoad(){
    if(this.drawSessionPath.getLayers().length > 0) {
      const layer= this.drawSessionPath.getLayers()[0] as L.Polyline;
      layer.setLatLngs(this.currentSessionMetrics.path);
    } else {
      L.polyline(this.currentSessionMetrics.path, {color: 'blue'}).addTo(this.drawSessionPath);
    }
  }

  search(){
    if ('geolocation' in navigator) {
      navigator.geolocation.watchPosition(
        (position) => {
            this.map.setView([position.coords.latitude, position.coords.longitude], 20);
          this.userIsLocated = false;
        },
        (error) => {
          console.error('Erreur de géolocalisation :', error.message);
          this.show('danger', 'Position perdue', 'Erreur de geolocalisation');
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      console.error('La géolocalisation n’est pas supportée par ce navigateur.');
    }
  }

  updateMetrics(position: [number, number], distance = 0, speed = 0) {
    if(distance > 2) {
      this.currentSessionMetrics.lastPosition = position;
      this.currentSessionMetrics.distance += distance;
      this.currentSessionMetrics.speed = speed;
    }
  }

  updateMarker(marker: L.Marker | null, position: GeolocationPosition, distance: number) {
      const currentMarker = this.markerGroup.getLayers()[0] as L.Marker;
      if (marker) {
        if(distance > 2) {
        currentMarker.setLatLng([position.coords.latitude, position.coords.longitude]);
        this.currentSessionMetrics.path.push([position.coords.latitude, position.coords.longitude]);
        this.drawSessionRoad()
        }
      } else {
        this.markerGroup.addLayer(L.marker([position.coords.latitude, position.coords.longitude], {icon: this.markerIcon}));
      }
  }


  
  resetMetrics() {
    this.currentSessionMetrics = {
      distance: 0,
      elevation: 0,
      speed: 0,
      lastPosition: null,
      path: []
    }
  }

  getUserLocation() {
    let firstPosition = false
    if ('geolocation' in navigator) {
      let distance = 0;
      navigator.geolocation.watchPosition(
        (position) => {
          if(!firstPosition)this.show('success', 'Position trouvée', 'Vous êtes maintenant géolocalisé');
          firstPosition = true;
          if(this.timerState()  === 'start') {
            if (!this.currentSessionMetrics.lastPosition) {
              this.currentSessionMetrics.lastPosition = [position.coords.latitude, position.coords.longitude];
            }

            if (position.coords.latitude && position.coords.longitude && this.currentSessionMetrics.lastPosition) {
              distance = this.calculateDistance(
                this.currentSessionMetrics.lastPosition[0],
                this.currentSessionMetrics.lastPosition[1],
                position.coords.latitude,
                position.coords.longitude
              )
              this.updateMetrics([position.coords.latitude, position.coords.longitude], distance, position.coords.speed || 0);
              this.updateMarker(this.markerGroup.getLayers()[0] as L.Marker, position, distance);
            }
          }
        },
        (error) => {
          console.error('Erreur de géolocalisation :', error.message);
          firstPosition = false;
          this.show('danger', 'Position perdue', 'Erreur de geolocalisation');
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      console.error('La géolocalisation n’est pas supportée par ce navigateur.');
    }
  }

  calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371000; // Rayon de la Terre en mètres
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // Résultat en mètres
  }

  confirm1(event: Event) {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message: 'Arrêter la session en cours ?',
      header: 'Confirmation',
      icon: 'pi pi-exclamation-triangle',
      acceptIcon:"none",
      rejectIcon:"none",
      rejectButtonStyleClass:"p-button-text",
      accept: () => {
        this.stopTimer();
      },
      reject: () => {
      }
    });
  }

  formatDate(date: Date): string {
    if(date) {
      const pad = (n: number) => String(n).padStart(2, '0');
      const year = date.getFullYear();
      const month = pad(date.getMonth() + 1); // Les mois sont basés sur 0
      const day = pad(date.getDate());
      const hours = pad(date.getHours());
      const minutes = pad(date.getMinutes());
      const seconds = pad(date.getSeconds());
      const milliseconds = String(date.getMilliseconds()).padStart(3, '0');

      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
    } else {
      return '2021-01-01 00:00:00.000';
    }
  }


  saveSession(){
    this.saveSessionForm.patchValue({
      timer_start: this.formatDate(this.timerStart!),
      timer_end: this.formatDate(new Date()),
      date: this.formatDate(new Date()),
      distance: this.currentSessionMetrics.distance.toFixed(0),
      hike_id: this.currentHikeId
    })
    if(this.saveSessionForm.valid) {
    this.saveSessionUseCase.execute(this.saveSessionForm.value).pipe(
      tap(() => {
        this.show('success', 'Session enregistrée', 'Votre session a été enregistrée avec succès');
        this.displaySaveSessionModal = false;
        this.saveSessionForm.reset();
        this.resetMetrics();
        setTimeout(() => {
          this.router.navigate(['/list']);
        }, 500);
      }),
      catchError((error) => {
        console.error('Error saving session', error);
        this.show('danger', 'Erreur lors de l\'enregistrement de la session', 'Une erreur est survenue lors de l\'enregistrement de votre session');
        return of(null);
      })
    ).subscribe()
  } else {
    console.log('form not valid');
      this.show('warn', 'Infos manquantes', 'Complétez vos données pour la session');

    }
  }

  show(severity: string, summary: string, detail: string) {
    this.messageService.add({ severity: severity, summary: summary, detail: detail });
}

}
