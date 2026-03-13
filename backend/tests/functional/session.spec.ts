import { test } from '@japa/runner'
import testUtils from "@adonisjs/core/services/test_utils";
import {UserFactory} from "#database/factories/user_factory";
import { SessionFactory } from '#database/factories/session_factory';
import { HikeFactory } from '#database/factories/hike_factory';

test.group('Session', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  test('should get all sessions for the logged user', async ({ client, assert }) => {
    const user = await UserFactory.create()
    const hike = HikeFactory.merge({ user_id: user.id }).create()
    await SessionFactory.merge({ user_id: user.id, hike_id: (await hike).id }).createMany(3)
    const response = await client.get('/api/session').loginAs(user).withCsrfToken()
    response.assertStatus(200)
    assert.typeOf(response.body(), 'array')
    assert.lengthOf(response.body(), 3)
  })

  test('should throw an error when user is not logged', async ({ client }) => {
    const user = await UserFactory.create()
    const hike = HikeFactory.merge({ user_id: user.id }).create()
    await SessionFactory.merge({ user_id: user.id, hike_id: (await hike).id }).create()
    const response = await client.get('/api/session').withCsrfToken()
    response.assertStatus(401)
  })

  test('should create a session for the logged user', async ({ client, assert }) => {
    const user = await UserFactory.create()
    const hike = HikeFactory.merge({ user_id: user.id }).create()
    const sessionDTO = {
      "date": "2024-10-30 17:00:00.000",
      "timer_start": "2024-10-29 17:00:00.000",
      "timer_end": "2024-10-29 18:23:45.123",
      "description": "Top celle là!",
      "distance": 1100,
      "rank": 4,
      "user_id": user.id,
      "hike_id": (await hike).id
    }
    const response = await client.post('/api/session').json(sessionDTO).loginAs(user).withCsrfToken()
    response.assertStatus(200)
    assert.propertyVal(response.body(), 'userId', user.id)
    assert.propertyVal(response.body(), 'distance', 1100)
  })

  test('should delete one session for the logged user', async ({ client }) => {
    const user = await UserFactory.create()
    const hike = HikeFactory.merge({ user_id: user.id }).create()
    const session = await SessionFactory.merge({ user_id: user.id, hike_id: (await hike).id }).create()
    const response = await client.delete(`/api/session/${session.id}`).loginAs(user).withCsrfToken()
    response.assertStatus(200)
  })
})
