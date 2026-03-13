import { UserDTO } from '../../../domain/dto/user/user.dto.js'
import User from '#models/user'

export class ModelToUserDtoMapper {
  map(model: User): UserDTO {
    return {
      id: model.id,
      firstName: model.firstName,
      lastName: model.lastName,
      email: model.email,
      pseudo: model.pseudo,
      city: model.city,
      hikes: model.hikes,
      likes: model.likes,
    }
  }
}
