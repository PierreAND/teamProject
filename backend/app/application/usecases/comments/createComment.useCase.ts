import {AddCommentDTO} from "../../../domain/dto/comments/addComment.dto.js";
import {CommentDTO} from "../../../domain/dto/comments/comment.dto.js";
import {ICommentRepositoryInterface} from "../../../domain/interfaces/ICommentRepository.interface.js";
import {inject} from "@adonisjs/core";

@inject()
export class CreateCommentUseCase {
  constructor(
    private commentRepository: ICommentRepositoryInterface
  ) {
  }

  async execute(comment: AddCommentDTO): Promise<CommentDTO>{
    return await this.commentRepository.createComment(comment)
  }
}
