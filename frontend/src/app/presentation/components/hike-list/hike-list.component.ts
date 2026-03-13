import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, of, tap } from 'rxjs';
import { GetAllSessionUseCase } from '../../../application/session/getAllSession.useCase';
import { Session } from '../../../domain/models/session.model';
import { AuthService } from '../../../infrastructure/services/auth.service';
import { SessionService } from '../../../infrastructure/services/session.service';
import {RatingModule} from 'primeng/rating';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {LoadingService} from '../../../infrastructure/services/loading.service';
import { DeleteSessionByIdUseCase } from '../../../application/session/deleteSession.useCase';
import {  ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-hike-list',
  standalone: true,
  providers: [ConfirmationService],
  imports: [CommonModule, RatingModule, FormsModule, ConfirmDialogModule, ReactiveFormsModule],
  templateUrl: './hike-list.component.html',
  styleUrls: ['./hike-list.component.scss']
})
export class HikeListComponent implements OnInit {
  sessions: Session[] = [];
 

  constructor(
    private sessionService: SessionService,
    private getAllSessionUseCase: GetAllSessionUseCase,
    private deleteSessionUseCase: DeleteSessionByIdUseCase,
    private authService: AuthService,
    private router: Router,
    private confirmService: ConfirmationService,
    private loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    this.loadSessions();
  }

  loadSessions(): void {
  this.loadingService.setSessionListLoading(true);
  this.getAllSessionUseCase.execute().pipe(
    tap(sessions => {
      this.loadingService.setSessionListLoading(false);
      console.log(sessions)
      this.sessions = sessions
    }
    ),
    catchError(error => {
      console.error(error);
      return of (null)
    })
  ).subscribe();
  }
/*
  onStartSession(session: Session): void {
  }*/

  onDetailsClick(session: Session): void {
    this.router.navigate([`/detail-session/${session.id}`]);
  }

  formatDate(date: Date){
    return new Date(date).toLocaleDateString();
  }
  onDelete(id: number | undefined): void {
    this.deleteSessionUseCase.execute(id!).subscribe(
      () => {
        this.sessions = this.sessions.filter(session => session.id !== id);
      },
      error => {
        console.error('Error deleting hike:', error);
      }
    );
  }
  confirm1(event: Event, id: number) {
    this.confirmService.confirm({
        target: event.target as EventTarget,
        message: 'Etes vous sur de vouloir supprimer ce parcours ?',
        header: 'Confirmation',
        icon: 'pi pi-exclamation-triangle',
        acceptIcon:"none",
        rejectIcon:"none",
        rejectButtonStyleClass:"p-button-text",
        accept: () => {
          this.onDelete(id);
        },
        reject: () => {
        }
    });
  }




}
