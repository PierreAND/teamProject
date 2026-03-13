import { test } from '@japa/runner'
import testUtils from "@adonisjs/core/services/test_utils";
import {UserFactory} from "#database/factories/user_factory";

test.group('Auth', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  test('should not register a user if email is missing', async ({ client }) => {
      const user = {
          "password": 'password',
          "firstName": 'John',
          "lastName": 'Doe',
          "pseudo": 'johndoe',
          "city": 'monCuq',
      }
      const response = await client.post('/auth/register').json(user)
      response.assertStatus(422)
  })
  test('should not register a user if password contain less than 8 caracters', async ({ client }) => {
    const user = {
      "password": 'short',
      "email": 'test@mail.com',
      "firstName": 'John',
      "lastName": 'Doe',
      "pseudo": 'johndoe',
      "city": 'monCuq',
    }
    const response = await client.post('/auth/register').json(user)
    response.assertStatus(422)
  })
    test('should register a user if all data are valid', async ({ client }) => {
    const user = {
        "email": 'test@mail.com',
        "password": 'password',
        "firstName": 'John',
        "lastName": 'Doe',
        "pseudo": 'johndoe',
        "city": 'monCuq',
    }
    const response = await client.post('/auth/register').json(user)
    response.assertStatus(201)
})
  test('should not login user if credential are invalid', async ({ client }) => {
    await UserFactory.create()
    const user = {
      "email": 'test@mail.com',
      "password": 'wrong',
    }
    const response = await client.post('/auth/login').json(user)
    response.assertStatus(400)
  })
  test('should login user if credential are valid', async ({ client, assert }) => {
    const user = await UserFactory.create()
    const userCredentials = {
      "email": 'test@mail.com',
      "password": 'password',
    }
    const response = await client.post('/auth/login').json(userCredentials)
    response.assertStatus(200)
    assert.equal(response.body().email, user.email)
  })
  test('should logout logged user', async ({ client, assert }) => {
    const user = await UserFactory.create()
    const response = await client.post('/auth/logout').loginAs(user).withCsrfToken()
    response.assertStatus(200)
    assert.equal(response.body().message, 'User logged out')
  })
})
