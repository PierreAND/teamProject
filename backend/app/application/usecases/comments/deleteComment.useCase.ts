import {ICommentRepositoryInterface} from "../../../domain/interfaces/ICommentRepository.interface.js";
import {inject} from "@adonisjs/core";

@inject()
export class DeleteCommentUseCase {
  constructor(
    private commentRepository: ICommentRepositoryInterface
  ) {
  }

  async execute(id: number): Promise<void>{
    return await this.commentRepository.deleteComment(id)
  }
}
