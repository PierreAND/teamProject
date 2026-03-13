import type { HttpContext } from '@adonisjs/core/http'
import {CommentValidator} from "#validators/comment";
import {CreateCommentUseCase} from "#usecases/comments/createComment.useCase";
import {inject} from "@adonisjs/core";
import {GetCommentByIdUseCase} from "#usecases/comments/getCommentById.useCase";
import {DeleteCommentUseCase} from "#usecases/comments/deleteComment.useCase";
import { AddCommentDTO } from '../../domain/dto/comments/addComment.dto.js';
import {GetCommentByHikeIdUseCase} from "#usecases/comments/getCommentByHikeId.useCase";
import {GetByIdHikeUseCase} from "#usecases/hike/getById.usecase";

@inject()
export default class CommentsController {

  constructor(
    private createCommentUseCase: CreateCommentUseCase,
    private getCommentByHikeIdUseCase: GetCommentByHikeIdUseCase,
    private deleteCommentUseCase: DeleteCommentUseCase,
    private getCommentByHikeId: GetCommentByIdUseCase,
    private getCommentById: GetCommentByIdUseCase,
    private getHikeByIdUseCase: GetByIdHikeUseCase
  ){}

  async post({auth, request, response}: HttpContext) {
    const userId = auth.user!.id
    const hikeId = request.all().hike_id
    const hike = await this.getHikeByIdUseCase.execute(hikeId)
    if(!hike){
      return response.notFound({message: 'Hike not found' })
    }
    const payload = await CommentValidator.validate(request.all())
    const dto: AddCommentDTO = {
      content: payload.content,
      hike_id: payload.hike_id,
      user_id: userId
    }
    const comment = await this.createCommentUseCase.execute(dto)
    return response.ok(comment)
  }

  async index({params, response}: HttpContext){
    const hikeId = params.id
    const comments = await this.getCommentByHikeIdUseCase.execute(Number(hikeId))
    console.log(comments, 'comment dans le controller')
    return response.ok(comments)
  }

  async deleteComment({params, auth, response}: HttpContext){
    const id = params.id
    const userId  = auth.user!.id
    const commentToDelete  = await this.getCommentById.execute(id)
    if(!commentToDelete){
      return response.notFound({message: 'Comment not found' })
    }
    if(commentToDelete.user_id !== userId){
      return response.unauthorized()
    }
    await this.deleteCommentUseCase.execute(id)
    return response.noContent()

  }
}
