import { CreateHikeDTO } from '../dto/hike/createHike.dto.js'
import { HikeEntity } from '../entities/hike.entity.js'

export abstract class IHikeRepository {
  abstract getAll(): Promise<HikeEntity[]>
  abstract getById(hikeId: number): Promise<HikeEntity | null>
  abstract create(hike: CreateHikeDTO): Promise<HikeEntity | null>
  abstract update(id: number, hike: Partial<CreateHikeDTO>): Promise<HikeEntity | undefined>
  abstract delete(hikeId: number, userId: number): void
  abstract getByUser(userId: number): Promise<HikeEntity[]>
}
