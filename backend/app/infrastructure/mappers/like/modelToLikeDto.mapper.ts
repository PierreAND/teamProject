import Like from "#models/like";
import {LikeDto} from "../../../domain/dto/likes/like.dto.js";

export class ModelToLikeDtoMapper {
  map(model: Like): LikeDto {
    return {
      hike_id: Number(model.hike_id),
      user_id: model.user_id
    }
  }
}
