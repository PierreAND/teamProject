import vine from '@vinejs/vine'

export const CommentValidator = vine.compile(
  vine.object({
    content: vine.string().minLength(1).maxLength(255),
    hike_id: vine.number().positive(),
  })
)
