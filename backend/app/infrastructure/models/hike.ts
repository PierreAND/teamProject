import { DateTime } from 'luxon'
import Like from '#models/like'
import Session from '#models/session'
import User from '#models/user'
import type {HasMany, BelongsTo} from '@adonisjs/lucid/types/relations'
import { BaseModel, column, hasMany, belongsTo } from '@adonisjs/lucid/orm'
import Comment from "#models/comment";

export default class Hike extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare title: string

  @column()
  declare description: string

  @column()
  declare path: JSON

  @column()
  declare localisation: string

  @column()
  declare distance: number

  @column()
  declare elevation: number

  @column()
  declare user_id: number

  @belongsTo(() => User, {
    foreignKey: 'user_id',
  })
  declare user: BelongsTo<typeof User>

  @hasMany(() => Session, {
    foreignKey: 'hike_id',
  })
  declare sessions: HasMany<typeof Session>

  @hasMany(() => Like, {
    foreignKey: 'hike_id',
  })
  declare likes: HasMany<typeof Like>

  @hasMany(() => Comment, {
    foreignKey: 'hike_id'
  })
  declare comments: HasMany<typeof Comment>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
