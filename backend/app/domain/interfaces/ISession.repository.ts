import { CreateSessionDTO } from '../dto/session/createSession.dto.js'
import { SessionEntity } from '../entities/session.entity.js'

export abstract class ISessionRepository {
  abstract getById(sessionId: number): Promise<SessionEntity | null>
  abstract getAllByUserId(userId: number): Promise<SessionEntity[]>
  abstract create(session: CreateSessionDTO): Promise<SessionEntity | null>
  abstract delete(id: number): void
}
