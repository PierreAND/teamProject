import {IUserRepository} from "../../../domain/interfaces/IUserRepository.interface.js";
import {UserDTO} from "../../../domain/dto/user/user.dto.js";
import {inject} from "@adonisjs/core";

@inject()
export class GetUserByIdUseCase {
  constructor(private userRepository: IUserRepository) {
  }

  async execute(id: number): Promise<UserDTO> {
    return await this.userRepository.getUserById(id)
  }
}
