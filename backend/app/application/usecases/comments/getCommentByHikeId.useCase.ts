import {CommentDTO} from "../../../domain/dto/comments/comment.dto.js";
import {ICommentRepositoryInterface} from "../../../domain/interfaces/ICommentRepository.interface.js";
import {inject} from "@adonisjs/core";

@inject()
export class GetCommentByHikeIdUseCase {
  constructor(
    private commentRepository: ICommentRepositoryInterface
  ) {
  }

  async execute(id: number): Promise<CommentDTO>{
    return await this.commentRepository.getCommentByHikeId(id)
  }
}
