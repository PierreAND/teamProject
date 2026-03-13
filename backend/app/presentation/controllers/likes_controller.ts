import type { HttpContext } from '@adonisjs/core/http'
import {AddLikeUseCase} from "#usecases/likes/addLike.useCase";
import {inject} from "@adonisjs/core";
import {RemoveHikeLikeUseCase} from "#usecases/likes/removeHikeLike.useCase";

@inject()
export default class LikesController {

  constructor(
    private likeHikeUseCase: AddLikeUseCase,
    private removeHikeLikeUseCase: RemoveHikeLikeUseCase
  ){}

  async add({auth, params, response }: HttpContext) {
    const hikeId = params.id
    const userId = auth.user!.id
    const likeAdded = await this.likeHikeUseCase.execute(hikeId, userId)
    return response.ok(likeAdded)
  }
  async remove({auth, params, response }: HttpContext) {
    const hikeId = params.id
    const userId = auth.user!.id
    await this.removeHikeLikeUseCase.execute(hikeId, userId)
    return response.noContent()
  }
}
