import Hike from '#models/hike'
import User from '#models/user'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Session extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  // @column()
  // declare title: string

  @column()
  declare description: string

  @column()
  declare date: DateTime

  @column()
  declare timer_start: DateTime

  @column()
  declare timer_end: DateTime

  @column()
  declare weather: string | null

  @column()
  declare distance: number | null

  @column()
  declare rank: number

  @column()
  declare user_id: number

  @column()
  declare hike_id: number

  // @column()
  // declare path: JSON

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => User, {
    foreignKey: 'user_id',
  })
  declare user: BelongsTo<typeof User>

  @belongsTo(() => Hike, {
    foreignKey: 'hike_id',
  })
  declare hike: BelongsTo<typeof Hike>
}
