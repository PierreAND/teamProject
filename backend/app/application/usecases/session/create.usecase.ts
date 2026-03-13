import { inject } from '@adonisjs/core'
import { ISessionRepository } from '../../../domain/interfaces/ISession.repository.js'
import { CreateSessionDTO } from '../../../domain/dto/session/createSession.dto.js'

@inject()
export class CreateSessionUsecase {
  constructor(private readonly repository: ISessionRepository) {}

  async execute(session: CreateSessionDTO) {
    return await this.repository.create(session)
  }
}
