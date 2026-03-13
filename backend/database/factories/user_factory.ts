import factory from '@adonisjs/lucid/factories'
import User from '#models/user'

export const UserFactory = factory
  .define(User, async ({ faker }) => {
    return {
      pseudo: 'le saumon',
      email: 'test@mail.com',
      password: 'password',
      firstName: 'moi',
      lastName: 'moi',
      city: 'MonCuq'
    }
  })
  .build()
