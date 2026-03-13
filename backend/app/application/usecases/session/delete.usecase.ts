import { inject } from '@adonisjs/core'
import { ISessionRepository } from '../../../domain/interfaces/ISession.repository.js'


@inject()
export class DeleteSessionUsecase {
  constructor(private readonly repository: ISessionRepository) {}

  async execute(id: number) {
    console.log(this.repository)
    return await this.repository.delete(id)
  }
}
