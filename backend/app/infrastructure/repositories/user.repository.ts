import { IUserRepository } from '../../domain/interfaces/IUserRepository.interface.js'
import { UserDTO } from '../../domain/dto/user/user.dto.js'
import { ModelToUserDtoMapper } from '../mappers/user/modelToUserDto.mapper.js'
import User from "#models/user";

export class UserRepository implements IUserRepository {
  constructor(
    private modelToUserDtoMapper: ModelToUserDtoMapper,
  ) {}
  async createUser(user: UserDTO): Promise<UserDTO> {
      const userCreated = await User.create(user)
      return this.modelToUserDtoMapper.map(userCreated)
  }
async getUserById(id: number): Promise<UserDTO> {
  const user = await User.query()
    .where('id', id)
    .preload('hikes', (hikeQuery) => {
      hikeQuery.preload('comments')
    })
    .firstOrFail()
  return this.modelToUserDtoMapper.map(user)
}
  async updateUser(user: UserDTO): Promise<UserDTO> {
    const findUser = await User.findOrFail(user.id)
    findUser.merge(user).save()
    return this.modelToUserDtoMapper.map(findUser)
  }
  async deleteUser(id: number): Promise<void> {
    await User.query().where('id', id).delete()
  }
}
