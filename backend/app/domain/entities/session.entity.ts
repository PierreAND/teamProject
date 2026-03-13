import { DateTime } from 'luxon'

export class SessionEntity {
  id!: number
  description!: string
  date!: DateTime<boolean>
  timer_start!: DateTime<boolean>
  timer_end!: DateTime<boolean>
  weather?: string | null
  distance?: number | null
  rank!: number
  user_id!: number
  hike_id!: number

  constructor(session: Partial<SessionEntity>) {
    Object.assign(this, session)
  }
}
