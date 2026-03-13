import factory from '@adonisjs/lucid/factories'
import Comment from '#models/comment'

export const CommentFactory = factory
  .define(Comment, async ({ faker }, param: number, param1: number) => {
    return {
      content: 'comment',
      hike_id: param,
      user_id: param1
    }
  })
  .build()
