   import { Link } from 'react-router'

// Pretend data until Brandon and Josh's database is merged
const sessions = [
	{ id: 1, title: 'React hooks', date: '2026-11-16', startsAt: '14:00', location: 'Room 2' },
	{ id: 2, title: 'Knex joins', date: '2026-11-17', startsAt: '10:00', location: 'Room 1' },
	{ id: 3, title: 'Testing with Vitest', date: '2026-11-18', startsAt: '13:00', location: 'Room 3' },
]

export default function Home() {
	return (
		<section>
			<h2>View All Upcoming Sessions</h2>
			<Link to="/sessions/new">Create Session</Link>

			<ul>
				{sessions.map((session) => (
					<li key={session.id}>
						<span>
							{session.title} – {session.date} {session.startsAt}, {session.location}
						</span>
						<Link to={`/sessions/${session.id}/edit`}>Edit</Link>
						<Link to={`/sessions/${session.id}`}>Sign up</Link>
					</li>
				))}
			</ul>
		</section>
	)
}
