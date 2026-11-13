/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('sessions').del()
  await knex('sessions').insert([
    {
      id: 1,
      title: 'Fancy Programming Session',
      topic: 'Enjoy a nice dinner at the eiffel tower, and code!',
      starts_at: '2026-11-14T09:50:00+13',
      location: 'Eiffel tower',
    },
    {
      id: 2,
      title: 'Tech-in with David',
      topic: 'Jump on call with david, he has the answers!',
      starts_at: '2027-5-03T04:30:00+13',
      location: 'Dev-academy, Wellington',
    },
    {
      id: 3,
      title: 'Working on React',
      topic: 'Let work on our react skills! useMutation!! ',
      starts_at: '2026-12-17T02:15:00+13',
      location: 'Auckland',
    },
  ])

  await knex('sign_ups').del()
  await knex('sign_ups').insert([
    {
      id: 1,
      sessions_id: 1,
      name: 'Brandon',
    },
    {
      id: 2,
      sessions_id: 2,
      name: 'Josh',
    },
    {
      id: 3,
      sessions_id: 3,
      name: 'Kathleen',
    },
  ])
}
