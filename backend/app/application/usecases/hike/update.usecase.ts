import { inject } from '@adonisjs/core'
import { CreateHikeDTO } from '../../../domain/dto/hike/createHike.dto.js'
import { IHikeRepository } from '../../../domain/interfaces/IHike.repository.js'

@inject()
export class UpdateHikeUsecase {
  constructor(private readonly repository: IHikeRepository) {}

  async execute(id: number, hike: Partial<CreateHikeDTO>) {
    return await this.repository.update(id, hike)
  }
}
