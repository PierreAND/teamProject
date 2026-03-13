import { DateTime } from 'luxon'

export class CreateSessionDTO {
  // title?: string
  description!: string
  date!: DateTime<boolean>
  timer_start!: DateTime<boolean>
  timer_end!: DateTime<boolean>
  weather?: string
  distance?: number
  rank!: number
  user_id!: number
  hike_id!: number
  // path?: JSON
}
