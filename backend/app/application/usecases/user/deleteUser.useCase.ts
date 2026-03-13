import {IUserRepository} from "../../../domain/interfaces/IUserRepository.interface.js";
import {inject} from "@adonisjs/core";

@inject()
export class DeleteUserUseCase {
  constructor(private userRepository: IUserRepository) {
  }

  async execute(id: number): Promise<void> {
    return await this.userRepository.deleteUser(id)
  }
}
