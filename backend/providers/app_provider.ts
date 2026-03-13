import type { ApplicationService } from '@adonisjs/core/types'
import { ModelToUserDtoMapper } from '../app/infrastructure/mappers/user/modelToUserDto.mapper.js'
import { UserRepository } from '../app/infrastructure/repositories/user.repository.js'
import { IUserRepository } from '../app/domain/interfaces/IUserRepository.interface.js'
import {ILikeRepository} from "../app/domain/interfaces/ILikeRepository.interface.js";
import {LikeRepository} from "../app/infrastructure/repositories/like.repository.js";
import {ModelToLikeDtoMapper} from "../app/infrastructure/mappers/like/modelToLikeDto.mapper.js";
import { HikeRepository } from '../app/infrastructure/repositories/hike.repository.js'
import { IHikeRepository } from '../app/domain/interfaces/IHike.repository.js'
import {ModelToCommentDtoMapper} from "../app/infrastructure/mappers/comment/modelToCommentDto.mapper.js";
import {ICommentRepositoryInterface} from "../app/domain/interfaces/ICommentRepository.interface.js";
import {CommentRepository} from "../app/infrastructure/repositories/comment.repository.js";
import { SessionRepository } from '../app/infrastructure/repositories/session.repository.js'
import { ISessionRepository } from '../app/domain/interfaces/ISession.repository.js'
import {
  MODEL_TO_USER_DTO_MAPPER,
  MODEL_TO_LIKE_DTO_MAPPER,
  MODEL_TO_COMMENT_DTO_MAPPER,
  USER_REPOSITORY,
  LIKE_REPOSITORY,
  COMMENT_REPOSITORY,
  HIKE_REPOSITORY,
  SESSION_REPOSITORY
} from 'App/Bindings/Constants'

export default class AppProvider {
  constructor(protected app: ApplicationService) {}

  /**
   * Register bindings to the container
   */
  register() {}

  /**
   * The container bindings have booted
   */
  async boot() {
    this.app.container.singleton('ModelToUserDtoMapper', () => {
      return new ModelToUserDtoMapper()
    })
    this.app.container.singleton('ModelToLikeDtoMapper', () => {
      return new ModelToLikeDtoMapper()
    })
    this.app.container.singleton('ModelToCommentMapper', () => {
      return new ModelToCommentDtoMapper
    })
    this.app.container.bind(IUserRepository, async (resolver) => {
      const modelToUserDtoMapper = await resolver.make('ModelToUserDtoMapper')
      return new UserRepository(modelToUserDtoMapper)
    })
    this.app.container.bind(ILikeRepository, async (resolver) => {
      const modelToLikeDtoMapper = await resolver.make('ModelToLikeDtoMapper')
      return new LikeRepository(modelToLikeDtoMapper)
    })
    this.app.container.bind(ICommentRepositoryInterface, async(resolver)=> {
      const modelToCommentDtoMapper = await resolver.make('ModelToCommentMapper')
      return new CommentRepository(modelToCommentDtoMapper)
    })
    this.app.container.singleton(IHikeRepository, () => {
      return new HikeRepository()
    })
    this.app.container.singleton(ISessionRepository, () => {
      return new SessionRepository()
    })
  }

  /**
   * The application has been booted
   */
  async start() {}

  /**
   * The process has been started
   */
  async ready() {}

  /**
   * Preparing to shutdown the app
   */
  async shutdown() {}
}
