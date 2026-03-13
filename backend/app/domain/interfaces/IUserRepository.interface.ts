import { UserDTO } from '../dto/user/user.dto.js'
import {UpdateUserDTO} from "../dto/user/updateUser.dto.js";
import { CreateUserDTO } from '../dto/user/createUser.dto.js';

export abstract class IUserRepository {
  abstract createUser(user: CreateUserDTO): Promise<UserDTO>
  abstract getUserById(id: number): Promise<UserDTO>
  abstract updateUser(user: UpdateUserDTO): Promise<UserDTO>
  abstract deleteUser(id: number): Promise<void>
}
