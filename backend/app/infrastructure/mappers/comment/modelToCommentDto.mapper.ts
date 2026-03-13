import Comment from "#models/comment";
import {CommentDTO} from "../../../domain/dto/comments/comment.dto.js";

export class ModelToCommentDtoMapper {
  map(model: Comment): CommentDTO {
    return {
      id: model.id,
      content: model.content,
      user_id: model.user_id,
      hike_id: model.hike_id,
      user: {
        pseudo: model.user?.pseudo || '',
      }
    }
  }
}
