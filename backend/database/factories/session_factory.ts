import Session from '#models/session'
import factory from '@adonisjs/lucid/factories'


export const SessionFactory = factory
  .define(Session, async (param?: {userId: number, hikeId: number}) => {
    return {
      date: "2024-10-30 17:00:00.000",
      timer_start: "2024-10-29 17:00:00.000",
      timer_end: "2024-10-29 18:23:45.123",
      description: "Top celle là!",
      distance: 1112.4,
      rank: 5,
      user_id: param?.userId || 1,
      hike_id: param?.hikeId || 1,
    }
  })
  .build()
