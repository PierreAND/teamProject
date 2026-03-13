import { inject } from '@adonisjs/core'
import { IHikeRepository } from '../../../domain/interfaces/IHike.repository.js'

@inject()
export class GetAllHikeUsecase {
  constructor(private readonly repository: IHikeRepository) {}

  async execute() {
    return await this.repository.getAll()
  }
}
