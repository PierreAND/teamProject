import type { HttpContext } from '@adonisjs/core/http'
import {inject} from "@adonisjs/core";
import {GetUserByIdUseCase} from "#usecases/user/getUserById.useCase";
import {UpdateUserDTO} from "../../domain/dto/user/updateUser.dto.js";
import {UpdateUserUseCase} from "#usecases/user/updateUser.useCase";
import {updateUserValidator} from "#validators/user";
import {DeleteUserUseCase} from "#usecases/user/deleteUser.useCase";

@inject()
export default class UsersController {

  constructor(
    private getUserByIdUseCase: GetUserByIdUseCase,
    private updateUserUseCase: UpdateUserUseCase,
    private deleteUserUseCase: DeleteUserUseCase,
  ) {}

  async show({auth, response, request }: HttpContext) {
    console.log(request.headers())
    const userId = auth.user!.id
    const getUser = await this.getUserByIdUseCase.execute(Number(userId))
    return response.ok(getUser )
  }
  async update({auth, request, response }: HttpContext) {
    const userId = auth.user!.id
    const payload = request.all()
    await updateUserValidator.validate(payload)
    payload.id = Number(userId)
    const dto: UpdateUserDTO = {
      id: userId,
      email: payload.email,
      firstName: payload.firstName,
      lastName: payload.lastName,
      city: payload.city,
      pseudo: payload.pseudo
    }
    const updatedUser = await this.updateUserUseCase.execute(dto)
    return response.ok(updatedUser)
  }
  async delete({ auth, response }: HttpContext) {
    const userId = auth.user!.id
    await this.deleteUserUseCase.execute(Number(userId))
    return response.noContent()
  }
}
