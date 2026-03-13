import { inject } from '@adonisjs/core'
import { ISessionRepository } from '../../../domain/interfaces/ISession.repository.js'

@inject()
export class GetByIdSessionUsecase {
  constructor(private readonly repository: ISessionRepository) {}

  async execute(sessionId: number) {
    console.log(this.repository)
    return await this.repository.getById(sessionId)
  }
}
