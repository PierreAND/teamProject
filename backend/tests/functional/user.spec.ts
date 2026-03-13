import { test } from '@japa/runner'
import testUtils from "@adonisjs/core/services/test_utils";
import {UserFactory} from "#database/factories/user_factory";
import {HikeFactory} from "#database/factories/hike_factory";
import {CommentFactory} from "#database/factories/comment_factory";

test.group('User', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  test('should get a user profil for logged user', async ({ client, assert }) => {
    const user = await UserFactory.create()
    const hike = await HikeFactory.merge({ user_id: user.id }).create()
    const comment = await CommentFactory.merge({hike_id: hike.id, user_id: user.id}).create()
    const response = await client.get('/api/user/profil').loginAs(user).withCsrfToken()
    response.assertStatus(200)
    assert.equal(response.body().id, user.id)
    assert.equal(response.body().hikes[0].id, hike.id)
    assert.equal(response.body().hikes[0].comments[0].id, comment.id)
  })
  test('should not get any user profil if user is not logged', async ({ client }) => {
    await UserFactory.create()
    const response = await client.get('/api/user/profil').withCsrfToken()
    response.assertStatus(401)
  })
  test('should update user profil of logged user', async ({ client, assert }) => {
    const user = await UserFactory.create()
    const updateData = {
      pseudo: 'updated pseudo'
    }
    const response = await client.put('/api/user/profil').json(updateData).loginAs(user).withCsrfToken()
    response.assertStatus(200)
    assert.equal(response.body().id, user.id)
    assert.equal(response.body().pseudo, updateData.pseudo)
  })
  test('should not update any user profil if user is not logged', async ({ client }) => {
    await UserFactory.create()
    const updateData = {
      pseudo: 'updated pseudo'
    }
    const response = await client.put('/api/user/profil').json(updateData).withCsrfToken()
    response.assertStatus(401)
  })
  test('should delete profil of logged user', async ({ client }) => {
    const user = await UserFactory.create()
    const response = await client.delete('/api/user/profil').loginAs(user).withCsrfToken()
    response.assertStatus(204)
  })
  test('should not delete any user profil if user is not logged', async ({ client }) => {
    await UserFactory.create()
    const response = await client.delete('/api/user/profil').withCsrfToken()
    response.assertStatus(401)
  })
})
