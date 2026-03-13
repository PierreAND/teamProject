import vine from '@vinejs/vine'

export const RegisterUserValidator = vine.compile(
  vine.object({
    email: vine.string().email(),
    pseudo: vine.string(),
    password: vine.string().minLength(8),
    firstName: vine.string(),
    lastName: vine.string(),
    city: vine.string(),
  })
)

export const updateUserValidator = vine.compile(
  vine.object({
    email: vine.string().email().optional(),
    pseudo: vine.string().optional(),
    firstName: vine.string().optional(),
    lastName: vine.string().optional(),
    city: vine.string().optional(),
  })
)
