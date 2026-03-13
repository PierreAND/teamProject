import { test } from '@japa/runner'
import testUtils from "@adonisjs/core/services/test_utils";
import {HikeFactory} from "#database/factories/hike_factory";
import {UserFactory} from "#database/factories/user_factory";
import {CommentFactory} from "#database/factories/comment_factory";

test.group('Comments', (group) => {
  group.each.setup(() => testUtils.db().withGlobalTransaction())

  test('should add a comment if user is logged', async ({ client, assert }) => {
    const user = await UserFactory.create()
    const hike = await HikeFactory.merge({ user_id: user.id }).create()
    const comment = {
      "content": "text comment",
      "hike_id": hike.id
    }
    const response = await client.post('/api/comment').json(comment).loginAs(user).withCsrfToken()
    response.assertStatus(200)
  })
  test('should not add a comment if user is not logged', async ({ client }) => {
    const user = await UserFactory.create()
    const hike = await HikeFactory.merge({ user_id: user.id }).create()
    const comment = {
      "content": "text comment",
      "hike_id": hike.id
    }
    const response = await client.post('/api/comment').json(comment).withCsrfToken()
    response.assertStatus(401)
  })
  test('should delete a comment if user is logged', async ({ client }) => {
    const user = await UserFactory.create()
    const hike = await HikeFactory.merge({ user_id: user.id }).create()
    const comment = await CommentFactory.merge({hike_id: hike.id, user_id: user.id}).create()

    const response = await client.delete(`/api/comment/${comment.id}`).loginAs(user).withCsrfToken()
    response.assertStatus(204)
  })
  test('should not delete a comment if user is not logged', async ({ client }) => {
    const user = await UserFactory.create()
    const hike = await HikeFactory.merge({ user_id: user.id }).create()
    const comment = await CommentFactory.merge({hike_id: hike.id, user_id: user.id}).create()

    const response = await client.delete(`/api/comment/${comment.id}`).withCsrfToken()
    response.assertStatus(401)
  })
  /*test('should not add a comment if hike not exist', async ({ client }) => {
    const user = await UserFactory.create()
    await HikeFactory.merge({ user_id: user.id }).create()
    const comment = {
      "content": "text comment",
      "hike_id": 45
    }
    const response = await client.post('/api/comment').json(comment).loginAs(user).withCsrfToken()
    response.assertStatus(404)
  })*/
})
