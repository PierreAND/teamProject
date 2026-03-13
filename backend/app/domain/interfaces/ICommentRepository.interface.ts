import {AddCommentDTO} from "../dto/comments/addComment.dto.js";
import {CommentDTO} from "../dto/comments/comment.dto.js";

export abstract class ICommentRepositoryInterface {
  abstract createComment(comment: AddCommentDTO): Promise<CommentDTO>
  abstract deleteComment(id: number): Promise<void>
  abstract getCommentById(id: number): Promise<CommentDTO[]>
  abstract getCommentByHikeId(id: number): Promise<CommentDTO[]>
}
