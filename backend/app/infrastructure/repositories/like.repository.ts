import {ILikeRepository} from "../../domain/interfaces/ILikeRepository.interface.js";
import Like from "#models/like";
import {ModelToLikeDtoMapper} from "../mappers/like/modelToLikeDto.mapper.js";
import { LikeDto } from "../../domain/dto/likes/like.dto.js";

export class LikeRepository implements ILikeRepository  {

  constructor(
    private modelToLikeDtoMapper: ModelToLikeDtoMapper
  ) {
  }

  async addLike(hikeId: number, userId: number): Promise<LikeDto> {
    const likeAdded = await Like.create({
      hike_id: hikeId,
      user_id: userId
    })
    return this.modelToLikeDtoMapper.map(likeAdded)
  }
  async removeLike(hikeId: number, userId: number) {
    await Like.query().where('hike_id', hikeId).where('user_id', userId).delete
  }
}
