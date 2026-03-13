import { UserEntity } from '../../../domain/entities/user.entity.js'
import User from '#models/user'

export class EntityToUserModel {
  map(entity: UserEntity): Partial<User> {
    return {
      id: entity.id,
      firstName: entity.firstName,
      lastName: entity.lastName,
      email: entity.email,
      pseudo: entity.pseudo,
      city: entity.city,
      password: entity.password,
    }
  }
}
