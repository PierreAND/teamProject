import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { CreateCommentUseCase } from './application/comment/createComment.useCase';
import { GetAllCommentsUseCase } from './application/comment/getAllComments.useCase';
import { GetAllSessionUseCase } from './application/session/getAllSession.useCase';
import { GetSessionByIdUseCase } from './application/session/getSessionById.useCase';
import { SaveSessionUseCase } from './application/session/saveSession.useCase';
import { CreateHikeUseCase } from './application/usescases/hikes/createHike.usecases';
import { DeleteHikeUseCase } from './application/usescases/hikes/deleteHike.usecases';
import { HIKE_REPOSITORY_TOKEN } from './domain/repositories/hike.repository';
import { COMMENT_REPOSITORY_TOKEN } from './domain/repositories/ICommentRepository.interface';
import { SESSION_REPOSITORY_TOKEN } from './domain/repositories/IsessionRepository.interface';
import { NavigationRepository } from './domain/repositories/navigation.repository';
import { CommentRepository } from './infrastructure/repositories/comment.repository';
import { HikeRepositoryImpl } from './infrastructure/repositories/hike.repository';
import { OpenRouteServiceRepository } from './infrastructure/repositories/openRouteRepository';
import { SessionRepository } from './infrastructure/repositories/session.repository';
import { DeleteSessionByIdUseCase } from './application/session/deleteSession.useCase';
import { PROFIL_REPOSITORY_TOKEN } from './domain/repositories/IprofileRepository.interface';
import { UserRepository } from './infrastructure';
import { GetProfileConnectedUseCase } from './application/profile/getProfileConnected.useCase';
import { updateProfileUseCase } from './application/profile/updateProfile.useCase';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations(),
    {provide: NavigationRepository, useClass: OpenRouteServiceRepository},
    {provide: HIKE_REPOSITORY_TOKEN, useClass: HikeRepositoryImpl},
    {provide: SESSION_REPOSITORY_TOKEN, useClass: SessionRepository},
    {provide: COMMENT_REPOSITORY_TOKEN, useClass: CommentRepository},
    {provide: PROFIL_REPOSITORY_TOKEN, useClass: UserRepository},
    CreateHikeUseCase,
    DeleteHikeUseCase,
    SaveSessionUseCase,
    GetSessionByIdUseCase,
    GetAllSessionUseCase,
    CreateCommentUseCase,
    GetAllCommentsUseCase,
    DeleteSessionByIdUseCase,
    GetProfileConnectedUseCase,
    updateProfileUseCase,
  ],
};