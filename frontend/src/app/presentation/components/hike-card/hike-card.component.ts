import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DeleteHikeUseCase } from '../../../application/usescases/hikes/deleteHike.usecases';
import { GetHikesUseCase } from '../../../application/usescases/hikes/getHikes.usecases';
import { UpdateHikeUseCase } from '../../../application/usescases/hikes/updateHike.usecases';
import { Hike, HikeUtils } from '../../../domain/models/hike.model';
import { AuthService } from '../../../infrastructure';
import { GetUserHikesUseCase } from '../../../application/usescases/hikes/getUserHikes.usecases';
import { ImageService } from '../../../infrastructure/services/image.service';
import {LoadingService} from '../../../infrastructure/services/loading.service';

@Component({
  selector: 'app-hike-card',
  standalone: true,
  imports: [
    CommonModule,
    ConfirmDialogModule,
    ButtonModule
  ],
  providers: [ConfirmationService],
  templateUrl: './hike-card.component.html',
  styleUrls: ['./hike-card.component.scss'],
})
export class HikeCardComponent implements OnInit {
  @Input() hikes: Hike[] = [];
  @Input() isHomePage = false;
  filtering = false;
  isLogged;
  isProfil = false;
HikeUtils: any;

  constructor(
    private getHikesUseCase: GetHikesUseCase,
    private deleteHikeUseCase: DeleteHikeUseCase,
    private updateHikeUseCase: UpdateHikeUseCase,
    private confirmationService: ConfirmationService,
    private getUserHikesUseCase: GetUserHikesUseCase,
    private router: Router,
    private authService: AuthService,
    public imageService: ImageService,
    readonly loadingService: LoadingService
  ) {
    this.isLogged = this.authService.isLogged;
  }

  ngOnInit(): void {
    console.log('init hike card');
    if ( this.router.url.includes('profil') ) {
      this.isProfil = true
    }
    if (!this.isHomePage && (!this.hikes || this.hikes.length === 0) && !this.isProfil ){
           this.loadHikes();

    }
   
  }

  private async loadHikes(): Promise<void> {
    this.loadingService.setHikeListLoading(true);
      this.getHikesUseCase.execute().subscribe(
        (hikes: Hike[]) => {
          this.loadingService.setHikeListLoading(false);
          this.hikes = hikes.map(hike => ({
            ...hike,
            imageUrl: this.imageService.getRandomImage()
          }));
        },
        error => {
          console.error('Error loading hikes:', error);
        }
      );
  }

  getDifficulty(distance: number, elevation: number): string {
    return HikeUtils.calculateDifficulty(distance, elevation);
  }

  onDetailsClick(hike: Hike): void {
    this.router.navigate(['/parcours', hike.id]);
  }

  deleteHike(id: number): void {
    this.deleteHikeUseCase.execute(id).subscribe(
      () => {
        this.hikes = this.hikes.filter(hike => hike.id !== id);
      },
      error => {
        console.error('Error deleting hike:', error);
      }
    );
  }

  gotToSessionScreen(id: number){
    this.router.navigate([`/session/${id}`]);
  }

  confirm1(event: Event, id: number) {
    this.confirmationService.confirm({
        target: event.target as EventTarget,
        message: 'Etes vous sur de vouloir supprimer ce parcours ?',
        header: 'Confirmation',
        icon: 'pi pi-exclamation-triangle',
        acceptIcon:"none",
        rejectIcon:"none",
        rejectButtonStyleClass:"p-button-text",
        accept: () => {
          this.deleteHike(id);
        },
        reject: () => {
        }
    });
  }

  goToEditor(){
    this.router.navigate(['/map']);
  }

  filter() {
    this.filtering = !this.filtering;
    if (this.filtering) {
      this.loadMyHikes();
    } else {
      this.loadHikes();
    }
  }

  loadMyHikes() {
    this.getUserHikesUseCase.execute().subscribe(
      (hikes: Hike[]) => {
        this.hikes = hikes.map(hike => ({
          ...hike,
          imageUrl: this.imageService.getRandomImage()
        }));
      },
      error => {
        console.error('Error loading hikes:', error);
      }
    )
  }



}
