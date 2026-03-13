import User from "#models/user";
import { RegisterUserUseCase } from "#usecases/user/registerUser.useCase";
import { RegisterUserValidator } from "#validators/user";
import { inject } from "@adonisjs/core";
import type { HttpContext } from '@adonisjs/core/http';

@inject()
export default class AuthController {
  constructor(
    private registerUserUseCase: RegisterUserUseCase,
  ) {}

  async registerUser({ request, response }: HttpContext) {
    const payload = request.only(['email', 'password', 'firstName', 'lastName', 'city', 'pseudo'])
    const validate = await RegisterUserValidator.validate(payload)
    const dto = {
      email: validate.email,
      password: validate.password,
      firstName: validate.firstName,
      lastName: validate.lastName,
      city: validate.city,
      pseudo: validate.pseudo
    }
    const createdUser= await this.registerUserUseCase.execute(dto)
    response.created({createdUser})
  }

  async login({auth, request, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])
    const user = await User.verifyCredentials(email, password)
    await auth.use('web').login(user)
    response.ok(user)
  }

  async logout({auth, response}: HttpContext) {
    await auth.use('web').logout()
    response.clearCookie('adonis-session');
    response.ok({message: 'User logged out'})
  }

  async checkLogged({auth, response}: HttpContext) {
    const isLogged = await auth.check()
    response.ok({logged: isLogged, user: auth.user})
  }
}
