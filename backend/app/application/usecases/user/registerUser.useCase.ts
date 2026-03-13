import {IUserRepository} from "../../../domain/interfaces/IUserRepository.interface.js";
import {UserDTO} from "../../../domain/dto/user/user.dto.js";
import {inject} from "@adonisjs/core";
import { CreateUserDTO } from "../../../domain/dto/user/createUser.dto.js";

@inject()
export class RegisterUserUseCase {
  constructor(private userRepository: IUserRepository) {
  }

  async execute(user: CreateUserDTO): Promise<UserDTO> {
    return await this.userRepository.createUser(user)
  }
}
