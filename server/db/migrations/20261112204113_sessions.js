/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function up(knex) {
  return knex.schema
    .createTable('sessions', (table) => {
      table.increments('id').primary()
      table.string('title')
      table.string('topic')
      table.dateTime('starts_at')
      table.string('location')
    })
    .createTable('sign_ups', (table) => {
      table.increments('id')
      table
        .integer('sessions_id')
        .references('id')
        .inTable('sessions')
        .onDelete('CASCADE')
      table.string('name')
    })
}

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function down(knex) {
  await knex.schema.dropTable('sign_ups')
  await knex.schema.dropTable('sessions')
}
