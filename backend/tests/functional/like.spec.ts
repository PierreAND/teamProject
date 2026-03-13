import { test } from '@japa/runner'
import testUtils from "@adonisjs/core/services/test_utils";
import {UserFactory} from "#database/factories/user_factory";
import {HikeFactory} from "#database/factories/hike_factory";

test.group('Like', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  test('logged user should like a hike', async ({ client, assert }) => {
    const user = await UserFactory.create()
    const hike = await HikeFactory.merge({ user_id: user.id }).create()
    const response = await client.post(`/api/like/add/${hike.id}`).loginAs(user).withCsrfToken()
    response.assertStatus(200)
/*    assert.equal(response.body().hikeId, hike.id)
    assert.equal(response.body().userId, user.id)*/
  })
  test('logged user should unlike a hike', async ({ client }) => {
    const user = await UserFactory.create()
    const hike = await HikeFactory.merge({ user_id: user.id }).create()
    const response = await client.post(`/api/like/remove/${hike.id}`).loginAs(user).withCsrfToken()
    response.assertStatus(204)
  })
  test('unlogged user should not like any hike', async ({ client }) => {
    const user = await UserFactory.create()
    const hike = await HikeFactory.merge({ user_id: user.id }).create()
    const response = await client.post(`/api/like/add/${hike.id}`).withCsrfToken()
    response.assertStatus(401)
  })
  test('unlogged user should not unlike any hike', async ({ client }) => {
    const user = await UserFactory.create()
    const hike = await HikeFactory.merge({ user_id: user.id }).create()
    const response = await client.post(`/api/like/remove/${hike.id}`).withCsrfToken()
    response.assertStatus(401)
  })
})
