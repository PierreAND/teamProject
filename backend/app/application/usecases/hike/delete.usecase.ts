import { inject } from '@adonisjs/core'
import { IHikeRepository } from '../../../domain/interfaces/IHike.repository.js'

@inject()
export class DeleteHikeUsecase {
  constructor(private readonly repository: IHikeRepository) {}

  async execute(id: number, userId: number) {
    return await this.repository.delete(id, userId)
  }
}
