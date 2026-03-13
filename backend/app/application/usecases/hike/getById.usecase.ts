import { inject } from '@adonisjs/core'
import { IHikeRepository } from '../../../domain/interfaces/IHike.repository.js'

@inject()
export class GetByIdHikeUseCase {
  constructor(private readonly repository: IHikeRepository) {}

  async execute(id: number) {
    return await this.repository.getById(id)
  }
}
