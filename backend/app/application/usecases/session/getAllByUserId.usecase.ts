import { inject } from '@adonisjs/core'
import { ISessionRepository } from '../../../domain/interfaces/ISession.repository.js'

@inject()
export class GetAllByUserIdSessionUsecase {
  constructor(private readonly repository: ISessionRepository) {}

  async execute(userId: number) {
    console.log(this.repository)
    return await this.repository.getAllByUserId(userId)
  }
}
