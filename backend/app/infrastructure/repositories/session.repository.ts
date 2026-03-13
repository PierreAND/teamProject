import Session from '#models/session'
import { CreateSessionDTO } from '../../domain/dto/session/createSession.dto.js'
import { ISessionRepository } from '../../domain/interfaces/ISession.repository.js'

export class SessionRepository implements ISessionRepository {
  async getById(sessionId: number) {
    try {
      return await Session.find(sessionId)
    } catch (error) {
      throw new Error('ERREUR FIND BY ID')
    }
  }
  async getAllByUserId(userId: number) {
    try {
      return await Session.findManyBy({
        user_id: userId,
      })
    } catch (error) {
      throw new Error('ERREUR GETALL')
    }
  }
  async create(createSessionDTO: CreateSessionDTO) {
    try {
      return await Session.create(createSessionDTO)
    } catch (error) {
      throw new Error('ERREUR CREATE')
    }
  }
  async update(id: number, updateSessionDTO: Partial<CreateSessionDTO>) {
    try {
      const session = await Session.find(id)
      const updatedSession = await session?.merge(updateSessionDTO).save()
      return updatedSession
    } catch (error) {
      throw new Error('ERREUR UPADTE')
    }
  }
  async delete(id: number) {
    try {
      const session = await Session.findByOrFail({ id })
      await session.delete()
    } catch (error) {
      throw new Error('ERREUR DELETE')
    }
  }
}
