import {Component, OnInit} from '@angular/core';
import {RouterOutlet, RouterModule, ActivatedRoute, Router, NavigationEnd} from '@angular/router';
import { NavigationComponent } from './presentation/components/navigation/navigation.component';
import { FooterComponent } from './presentation/components/footer/footer.component';
import { CommonModule } from '@angular/common';
import {SkeletonModule} from 'primeng/skeleton';
import {LoadingService} from './infrastructure/services/loading.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterModule,
    NavigationComponent,
    FooterComponent,
    SkeletonModule
  ]
})
export class AppComponent implements OnInit {
  title = 'frontend';
  isSession = false;

  constructor(
    private router: Router,
    readonly loadingService: LoadingService
  ){}

  ngOnInit(){
    window.scrollTo(0, 0);
    this.router.events.subscribe((event) => {
      if(event instanceof NavigationEnd) {
        console.log(event.url, 'URL');
        if (event.url.split('/')[1] === 'session') {
          this.isSession = true;
        } else {
          this.isSession = false;
        }
      }
    });
  }
}
