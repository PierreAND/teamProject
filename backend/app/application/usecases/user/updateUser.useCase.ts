import {IUserRepository} from "../../../domain/interfaces/IUserRepository.interface.js";
import {UserDTO} from "../../../domain/dto/user/user.dto.js";
import {inject} from "@adonisjs/core";
import {UpdateUserDTO} from "../../../domain/dto/user/updateUser.dto.js";

@inject()
export class UpdateUserUseCase {
  constructor(private userRepository: IUserRepository) {
  }

  async execute(user: UpdateUserDTO): Promise<UserDTO> {
    return await this.userRepository.updateUser(user)
  }
}
