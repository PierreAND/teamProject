import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'sessions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('description').notNullable()
      table.dateTime('date').notNullable()
      table.dateTime('timer_start').notNullable()
      table.dateTime('timer_end').notNullable()
      table.string('weather').nullable()
      table.float('distance').nullable()
      table.integer('rank').notNullable()
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE')
      table.integer('hike_id').unsigned().references('id').inTable('hikes').onDelete('CASCADE')

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
