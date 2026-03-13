import {LikeDto} from "../dto/likes/like.dto.js";

export abstract class ILikeRepository {
  abstract addLike(hikeId: number, userId: number): Promise<LikeDto>
  abstract removeLike(hikeId: number, userId: number): Promise<void>
}
