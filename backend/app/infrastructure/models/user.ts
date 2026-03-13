import { DateTime } from 'luxon'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import Session from '#models/session'
import Like from '#models/like'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Hike from '#models/hike'

const AuthFinder = withAuthFinder(() => hash.use('scrypt'), {
  uids: ['email'],
  passwordColumnName: 'password',
})

export default class User extends compose(BaseModel, AuthFinder) {
  @column({ isPrimary: true })
  declare id: number

  @column({
    columnName: 'firstName',
  })
  declare firstName: string

  @column({
    columnName: 'lastName',
  })
  declare lastName: string

  @column()
  declare email: string

  @column()
  declare pseudo: string

  @column()
  declare city: string

  @column({ serializeAs: null })
  declare password: string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null

  @hasMany(() => Session, {
    foreignKey: 'user_id',
  })
  declare sessions: HasMany<typeof Session>

  @hasMany(() => Like, {
    foreignKey: 'user_id',
  })
  declare likes: HasMany<typeof Like>

  @hasMany(() => Hike, {
    foreignKey: 'user_id',
  })
  declare hikes: HasMany<typeof Hike>
}
