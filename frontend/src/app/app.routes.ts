import { Routes } from '@angular/router';
import { LoginComponent } from './presentation/components/auth/login.component';
import { RegisterComponent } from './presentation/components/auth/register.component';
import { HikeCardComponent } from './presentation/components/hike-card/hike-card.component';
import { HikeDetailComponent } from './presentation/components/hike-detail/hike-detail.component';
import { HikeListComponent } from './presentation/components/hike-list/hike-list.component';
import { HomeComponent } from './presentation/components/home/home.component';
import { MapComponent } from './presentation/components/map/map.component';
import { UserProfileComponent } from './presentation/components/user-profile/user-profile.component';
import { SessionTrackerComponent } from './presentation/components/session-tracker/session-tracker.component';
import {DetailSessionComponent} from './presentation/components/detail-session/detail-session.component';
import {AuthGuard} from './presentation/guards/auth.guard';
import { AboutComponent } from './presentation/components/about/about.component';

export const routes: Routes = [
  {
    path: 'about',
    component: AboutComponent
  },
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'parcours',
    component: HikeCardComponent,
  },
  {
    path: 'parcours/:id',
    component: HikeDetailComponent,
  },
  {
    path: 'list',
    component: HikeListComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'register',
    component: RegisterComponent,
  },
  { path: 'map',
    canActivate: [AuthGuard],
    component: MapComponent },
  {
    path: 'session/:id',
    canActivate: [AuthGuard],
    component: SessionTrackerComponent,
  },
  {
    path: 'detail-session/:id',
    canActivate: [AuthGuard],
    component: DetailSessionComponent,
  },
  {
    path: 'profil',
    canActivate: [AuthGuard],
    component: UserProfileComponent
  }
];

