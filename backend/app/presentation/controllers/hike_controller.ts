import { inject } from '@adonisjs/core'
import { CreateHikeDTO } from '../../domain/dto/hike/createHike.dto.js'
import { HttpContext } from '@adonisjs/core/http'
import { GetAllHikeUsecase } from '#usecases/hike/getAll.usecase'
import { CreateHikeUsecase } from '#usecases/hike/create.usecase'
import { UpdateHikeUsecase } from '#usecases/hike/update.usecase'
import { DeleteHikeUsecase } from '#usecases/hike/delete.usecase'
import { GetByIdHikeUseCase } from '#usecases/hike/getById.usecase'
import {GetByUserUseCase} from "#usecases/hike/getByUser.usecase";
import { CreateHikeValidator, UpdateHikeValidator } from '#validators/hike'

@inject()
export default class HikeController {
  constructor(
    private getAllUsecase: GetAllHikeUsecase,
    private getByIdUsecase: GetByIdHikeUseCase,
    private createUsecase: CreateHikeUsecase,
    private updateUsecase: UpdateHikeUsecase,
    private deleteUsecase: DeleteHikeUsecase,
    private getByUserUsecase: GetByUserUseCase
  ) {}
  async getAll() {
    return await this.getAllUsecase.execute()
  }

  async getById({ params }: HttpContext) {
    return await this.getByIdUsecase.execute(params.id)
  }

  async create({ request, auth }: HttpContext) {
    const user = auth.user
    const body = request.body()
    body.user_id = user!.id
    await CreateHikeValidator.validate(body)
    return await this.createUsecase.execute(body as CreateHikeDTO)
  }

  async update({ params, request }: HttpContext) {
    const body = request.body()
    await UpdateHikeValidator.validate(body)
    return await this.updateUsecase.execute(params.id, body as Partial<CreateHikeDTO>)
  }

  async delete({ params, auth }: HttpContext) {
    const userId = auth.user!.id;
    return await this.deleteUsecase.execute(params.id, userId)
  }
  async getByUser({ auth }: HttpContext) {
    const userId = await auth.user!.id
    return await this.getByUserUsecase.execute(userId)
  }
}
