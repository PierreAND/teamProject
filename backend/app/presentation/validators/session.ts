import vine from "@vinejs/vine";

export const CreateSessionValidator = vine.compile(
  vine.object({
    description: vine.string(),
    date: vine.date({ formats: ['YYYY-MM-DD HH:mm:ss.SSS'] }),
    timer_start: vine.date({ formats: ['YYYY-MM-DD HH:mm:ss.SSS'] }),
    timer_end: vine.date({ formats: ['YYYY-MM-DD HH:mm:ss.SSS'] }),
    weather: vine.string().optional(),
    distance: vine.number().decimal([0, 2]).positive().optional(),
    rank: vine.number().decimal(0).positive().min(1).max(5),
    user_id: vine.number().decimal(0).positive(),
    hike_id: vine.number().decimal(0).positive(),
    // path: vine.record(vine.any()).optional(),
  })
)
