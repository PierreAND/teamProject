import Hike from '#models/hike'
import { CreateHikeDTO } from '../../domain/dto/hike/createHike.dto.js'
import { IHikeRepository } from '../../domain/interfaces/IHike.repository.js'

export class HikeRepository implements IHikeRepository {
  async getAll() {
    try {
      return await Hike.all()
    } catch (error) {
      throw new Error('ERREUR GETALL')
    }
  }

  async getById(id: number) {
    try {
      return await Hike.findOrFail(id)
    } catch (error) {
      throw new Error('ERREUR FIND BY ID')
    }
  }

  async create(createHikeDTO: CreateHikeDTO) {
    try {
      return await Hike.create(createHikeDTO)
    } catch (error) {
      throw new Error('ERREUR CREATE')
    }
  }
  async update(id: number, updateHikeDTO: Partial<CreateHikeDTO>) {
    try {
      const hike = await Hike.find(id)
      const updatedHike = await hike?.merge(updateHikeDTO).save()
      return updatedHike
    } catch (error) {
      throw new Error('ERREUR UPADTE')
    }
  }
  async delete(id: number, userId: number) {
    try {
      const hike = await Hike.findByOrFail({ id, user_id: userId })
      await hike.delete()
    } catch (error) {
      throw new Error('ERREUR DELETE')
    }
  }
  async getByUser(userId: number) {
    try {
      return await Hike.query().where('user_id', userId)
    } catch (error) {
      throw new Error('ERREUR GET BY USER')
    }
  }
}
