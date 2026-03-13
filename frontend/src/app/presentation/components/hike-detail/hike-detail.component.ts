import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GetHikeByIdUseCase } from '../../../application/usescases/hikes/getHikeById.usecase';
import {Hike, HikeUtils, pathData} from '../../../domain/models/hike.model';
import { CarouselComponent } from '../carousel/carousel.component';
import { CommentListComponent } from '../comments/comment-list.component';
import {ChartModule} from 'primeng/chart';
import { options } from '../map/map.config';
import {LeafletModule} from '@bluehalo/ngx-leaflet';
import {featureGroup, FeatureGroup, MapOptions} from 'leaflet';

import { mapOptions } from '../map/map.config';
import * as L from 'leaflet';
import {LoadingService} from '../../../infrastructure/services/loading.service';

@Component({
  selector: 'app-hike-detail',
  standalone: true,
  imports: [CommonModule, CarouselComponent, CommentListComponent, ChartModule, LeafletModule],
  templateUrl: './hike-detail.component.html',
  styleUrls: ['./hike-detail.component.scss']
})
export class HikeDetailComponent implements OnInit {
  hike?: Hike;
  options: any;
  chartData = {}
  difficulty : string | undefined
  mapOptions!: MapOptions;
  map!: L.Map;
  currentHikePath: [number, number][][] = [];
  drawSessionPath: FeatureGroup = featureGroup();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private getHikeByIdUseCase: GetHikeByIdUseCase,
    private loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    window.scrollTo(0, 0);
    this.mapOptions = mapOptions;
    this.options = options;
    this.options.aspectRatio = 1;
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadHike(parseInt(id, 10));
    }
  }

  private async loadHike(id: number): Promise<void> {
  this.loadingService.setHikeDetailLoading(true);
    this.getHikeByIdUseCase.execute(id).subscribe(
      (hike) => {
        this.loadingService.setHikeDetailLoading(false);
        console.log(hike);
        this.currentHikePath = hike.path!.path;
        this.chartData = {
          labels: hike.path?.chart.map((point) => point.lastPointDistance.toFixed(2)),
          datasets: [
            {
              label: 'Altitude',
              data: hike.path?.chart.map((point) => point.lastPointElevation.toFixed(2)),
              fill: true,
              backgroundColor: 'rgba(108,209,98,0.26)',
              borderColor: '#5e8859',
              tension: 0.2
            }
          ]
        }
        this.hike = hike;
        this.difficulty = HikeUtils.calculateDifficulty(hike.distance , hike.elevation)
      }
    );
    // try {
    //   console.log(id, 'hike id');
    //   this.hike = await this.getHikeByIdUseCase.execute(id);
    // } catch (error) {
    //   console.error('Error loading hike:', error);
    //   this.router.navigate(['/parcours']);
    // }
  }

  goToSessionScreen(){
    this.router.navigate([`/session/${this.hike?.id}`]);
  }

  goBack(): void {
    this.router.navigate(['/parcours']);
  }

  drawRoute(latLngs: [number, number][][]) {
    const routeLine = L.polyline(latLngs, { color: 'red' }).addTo(this.map);
  }

  mapReady(map: L.Map): void {
    this.map = map;
    this.map.addLayer(this.drawSessionPath);
    this.search()
    this.drawRoute(this.currentHikePath);


    setTimeout(() => {
      this.map.invalidateSize();
    }, 0);
  }

  search(){
    this.map.setView([this.currentHikePath[0][0][0],this.currentHikePath[0][0][1]], 15);
  }
}
