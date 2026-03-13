import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HikeListComponent } from './hike-list/hike-list.component';
import { HikeCardComponent } from './hike-card/hike-card.component';
import { HikeDetailComponent } from './hike-detail/hike-detail.component';
import { NavigationComponent } from './navigation/navigation.component';
import { HomeComponent } from './home/home.component';
import { ImageCarouselComponent } from './image-carousel/image-carousel.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule,
    HikeListComponent,
    HikeCardComponent,
    HikeDetailComponent,
    NavigationComponent,
    HomeComponent,
    ImageCarouselComponent
  ],
  exports: [
    HikeListComponent,
    HikeCardComponent,
    HikeDetailComponent,
    NavigationComponent,
    HomeComponent,
    ImageCarouselComponent
  ]
})
export class ComponentsModule { } 