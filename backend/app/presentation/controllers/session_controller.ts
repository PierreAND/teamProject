import { inject } from '@adonisjs/core'
import { HttpContext } from '@adonisjs/core/http'
import { GetAllByUserIdSessionUsecase } from '../../application/usecases/session/getAllByUserId.usecase.js'
import { GetByIdSessionUsecase } from '../../application/usecases/session/getById.usecase.js'
import { CreateSessionUsecase } from '../../application/usecases/session/create.usecase.js'
import { DeleteSessionUsecase } from '../../application/usecases/session/delete.usecase.js'
import { CreateSessionDTO } from '../../domain/dto/session/createSession.dto.js'
import { CreateSessionValidator } from '#validators/session'

@inject()
export default class SessionController {
  constructor(
    private getAllByUserIdUsecase: GetAllByUserIdSessionUsecase,
    private getByIdUsecase: GetByIdSessionUsecase,
    private createUsecase: CreateSessionUsecase,
    private deleteUsecase: DeleteSessionUsecase
  ) {}
  async getAllByUserId({ auth }: HttpContext) {
    const userId = auth.user!.id
    return await this.getAllByUserIdUsecase.execute(userId)
  }

  async getById({ params }: HttpContext) {
    return await this.getByIdUsecase.execute(params.sessionId)
  }

  async create({ request, auth }: HttpContext) {
    const user = auth.user!.id
    const body = request.body()
    body.user_id = user
    console.log(body)
    await CreateSessionValidator.validate(body)
    return await this.createUsecase.execute(body as CreateSessionDTO)
  }

  async delete({ params }: HttpContext) {
    return await this.deleteUsecase.execute(params.sessionId)
  }
}
