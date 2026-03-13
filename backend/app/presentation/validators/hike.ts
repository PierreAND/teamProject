import vine from "@vinejs/vine";

export const CreateHikeValidator = vine.compile(
  vine.object({
    title: vine.string().minLength(1).maxLength(255),
    description: vine.string(),
    path: vine.record(vine.any()),
    localisation: vine.string().minLength(1).maxLength(100),
    distance: vine.number().decimal([0, 2]).positive(),
    elevation: vine.number().decimal([0, 2]),
    user_id: vine.number().decimal(0).positive(),
  })
)

export const UpdateHikeValidator = vine.compile(
  vine.object({
    title: vine.string().minLength(1).maxLength(255).optional(),
    description: vine.string().optional(),
    path: vine.record(vine.any()).optional(),
    localisation: vine.string().minLength(1).maxLength(100).optional(),
    distance: vine.number().decimal([0, 2]).positive().optional(),
    elevation: vine.number().decimal([0, 2]).optional()
  })
)