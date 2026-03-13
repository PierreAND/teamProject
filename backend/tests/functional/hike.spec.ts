import { test } from '@japa/runner'
import testUtils from "@adonisjs/core/services/test_utils";
import {UserFactory} from "#database/factories/user_factory";
import { HikeFactory } from '#database/factories/hike_factory';

test.group('Hike', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  test('should get all hikes', async ({ client, assert }) => {
    const user = await UserFactory.create()
    await HikeFactory.merge({ user_id: user.id }).createMany(5)
    const response = await client.get('/api/hike')
    response.assertStatus(200)
    assert.typeOf(response.body(), 'array')
    assert.lengthOf(response.body(), 5)
  })

  test('should not create a hike when user is not logged', async ({ client }) => {
    const user = await UserFactory.create()
    await HikeFactory.merge({ user_id: user.id }).create()
    const hikeDTO = {
      "title": "New hike",
      "description": "Fake description",
      "localisation": "Brest",
      "distance": 1112.4,
      "elevation": 157,
      "path": {"test":"FeatureCollection"}
    }
    const response = await client.post('/api/hike').json(hikeDTO).withCsrfToken()
    response.assertStatus(401)
  })
  test('should create a hike when user is logged', async ({ client, assert }) => {
    const user = await UserFactory.create()
    await HikeFactory.merge({ user_id: user.id }).create()
    const hikeDTO = {
      "title": "New hike",
      "description": "Fake description",
      "localisation": "Brest",
      "distance": 1112.4,
      "elevation": 157,
      "path": {"test":"FeatureCollection"}
    }
    const response = await client.post('/api/hike').json(hikeDTO).loginAs(user).withCsrfToken()
    response.assertStatus(200)
    assert.propertyVal(response.body(), 'title', 'New hike')
  })


  test('should delete one hike for the logged user', async ({ client }) => {
    const user = await UserFactory.create()
    const hike = await HikeFactory.merge({ user_id: user.id }).create()
    const response = await client.delete(`/api/hike/${(await hike).id}`).loginAs(user).withCsrfToken()
    response.assertStatus(200)
  })
})
