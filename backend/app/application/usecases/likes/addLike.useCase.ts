import {inject} from "@adonisjs/core";
import {ILikeRepository} from "../../../domain/interfaces/ILikeRepository.interface.js";
import {LikeDto} from "../../../domain/dto/likes/like.dto.js";

@inject()
export class AddLikeUseCase {
  constructor(private likeRepository: ILikeRepository) {
  }

  async execute(hikeId: number, userId: number): Promise<LikeDto> {
    return await this.likeRepository.addLike(hikeId, userId);
  }
}
