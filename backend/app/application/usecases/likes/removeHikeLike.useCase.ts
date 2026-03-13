import {inject} from "@adonisjs/core";
import {ILikeRepository} from "../../../domain/interfaces/ILikeRepository.interface.js";

@inject()
export class RemoveHikeLikeUseCase {
  constructor(private likeRepository: ILikeRepository) {
  }

  async execute(hikeId: number, userId: number): Promise<void> {
    return await this.likeRepository.removeLike(hikeId, userId);
  }
}
