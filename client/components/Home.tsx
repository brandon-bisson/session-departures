import { Link } from 'react-router'

// Pretend data until Brandon and Josh's database is merged
const sessions = [
  { id: 1, title: 'React hooks', date: '2026-11-16', startsAt: '14:00', location: 'Room 2' },
  { id: 2, title: 'Knex joins', date: '2026-11-17', startsAt: '10:00', location: 'Room 1' },
  { id: 3, title: 'Testing with Vitest', date: '2026-11-18', startsAt: '13:00', location: 'Room 3' },
]

export default function Home() {
  return (
    <section className="mx-auto mt-8 max-w-3xl rounded-lg bg-indigo-50 p-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">View All Upcoming Sessions</h2>
        <Link
          to="/sessions/new"
          className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        >
          Create Session
        </Link>
      </div>

      <ul className="space-y-3">
        {sessions.map((session) => (
          <li
            key={session.id}
            className="flex items-center justify-between rounded bg-white p-4 shadow-sm"
          >
            <div>
              <p className="font-semibold">{session.title}</p>
              <p className="text-sm text-gray-600">
                {session.date} · {session.startsAt} · {session.location}
              </p>
            </div>

            <div className="flex gap-2">
              <Link
                to={`/sessions/${session.id}/edit`}
                className="rounded bg-green-500 px-3 py-1 text-white hover:bg-green-600"
              >
                Edit
              </Link>
              <Link
                to={`/sessions/${session.id}`}
                className="rounded bg-blue-500 px-3 py-1 text-white hover:bg-blue-600"
              >
                Sign up
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
