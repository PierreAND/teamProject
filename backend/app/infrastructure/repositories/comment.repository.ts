import {ICommentRepositoryInterface} from "../../domain/interfaces/ICommentRepository.interface.js";
import {AddCommentDTO} from "../../domain/dto/comments/addComment.dto.js";
import Comment from "#models/comment";
import { ModelToCommentDtoMapper } from "../mappers/comment/modelToCommentDto.mapper.js";
import {promises} from "node:dns";
import {CommentDTO} from "../../domain/dto/comments/comment.dto.js";


export class CommentRepository implements  ICommentRepositoryInterface {

  constructor(
    private commentModelToDtoMapper: ModelToCommentDtoMapper
  ){}

  async createComment(comment: AddCommentDTO){
    const addedComment = (await Comment.create(comment)).preload('user')
    return this.commentModelToDtoMapper.map(addedComment)
  }

  async deleteComment(id: number){
    await Comment.query().where('id', id).delete()
  }

  async getCommentById(id: number){
    const comment = await Comment.query().where('id', id)
    return this.commentModelToDtoMapper.map(comment[0])
  }

  async getCommentByHikeId(id: number): Promise<CommentDTO[]>{
    const comment = await Comment.query().where('hike_id', id).preload('user')
    return comment.map(this.commentModelToDtoMapper.map)
  }
}
