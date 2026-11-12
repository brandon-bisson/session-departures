import { Link } from 'react-router'
import NeonBackground from './NeonBackground.tsx'

// Pretend data until Brandon and Josh's database is merged
const sessions = [
  { id: 1, title: 'Kathleen Migrations Session', day: 'Mon 16 Nov', startsAt: '2:00pm', location: 'Room 2', who: 'Hosted by Kathleen' },
  { id: 2, title: 'Brandon useMutation', day: 'Tue 17 Nov', startsAt: '10:00am', location: 'Room 1', who: 'Hosted by Brandon' },
  { id: 3, title: 'Tech Session with Josh & Brandon', day: 'Wed 18 Nov', startsAt: '1:00pm', location: 'Room 3', who: 'Hosted by Josh & Brandon' },
]

// The next upcoming session, used by the Sign Up and Edit tiles
const next = sessions[0]

const tiles = [
  { title: 'Create a Session', text: 'Set up a new session for your kaupapa', to: '/sessions/new', color: '#ffc247', icon: 'plus' },
  { title: 'Sign Up', text: `Join the next session: ${next.title}`, to: `/sessions/${next.id}`, color: '#3b9eff', icon: 'user' },
  { title: 'Edit Session', text: `Update the next session: ${next.title}`, to: `/sessions/${next.id}/edit`, color: '#a87bff', icon: 'pen' },
]

const exo = { fontFamily: "'Exo 2', sans-serif" }

function TileIcon({ name, color }: { name: string; color: string }) {
  return (
    <svg aria-hidden="true" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {name === 'plus' && (<><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></>)}
      {name === 'user' && (<><circle cx="9" cy="8" r="4" /><path d="M2 21c0-4 3-6 7-6s7 2 7 6M19 8v6M16 11h6" /></>)}
      {name === 'pen' && (<><path d="M4 20h4L19 9l-4-4L4 16v4z" /><path d="M13 7l4 4" /></>)}
    </svg>
  )
}

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#060a1a] font-[Inter] text-[#eaf0ff]">
      <NeonBackground />

      <main className="relative mx-auto w-full max-w-[1200px] px-8 pb-40 pt-16">
        {/* Welcome */}
        <section className="mb-14 text-center">
          <p className="mb-4 text-base tracking-[0.4em] text-[#b4bfd9]">NAU MAI · HAERE MAI</p>
          <h1 style={exo} className="mb-4 text-6xl font-extrabold italic text-[#f3f6ff] [text-shadow:0_0_24px_rgba(59,158,255,0.45)] md:text-7xl">
            The Best Team
          </h1>
          <p className="text-xl text-[#b4bfd9]">Pair programming sessions for our cohort.</p>
        </section>

        {/* Page tiles */}
        <div className="mb-20 grid grid-cols-1 gap-8 md:grid-cols-3">
          {tiles.map((tile) => (
            <Link
              key={tile.title}
              to={tile.to}
              className="group flex min-h-72 flex-col items-center justify-center gap-5 rounded-3xl border-2 bg-[#0c1430]/90 p-10 text-center backdrop-blur-md transition duration-200 hover:-translate-y-2"
              style={{
                borderColor: tile.color,
                boxShadow: `0 0 36px ${tile.color}55, inset 0 0 24px ${tile.color}33`,
              }}
            >
              <TileIcon name={tile.icon} color={tile.color} />
              <span className="text-3xl font-semibold text-[#f3f6ff]">{tile.title}</span>
              <span className="text-lg text-[#c9d2ea]">{tile.text}</span>
              <span
                aria-hidden="true"
                className="mt-2 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 text-xl transition group-hover:translate-x-1"
                style={{ borderColor: tile.color, color: tile.color }}
              >
                →
              </span>
            </Link>
          ))}
        </div>

        {/* Sessions list */}
        <section>
          <h2 style={exo} className="mb-6 text-4xl font-extrabold italic text-[#f3f6ff]">
            Upcoming Sessions
          </h2>
          <ul className="flex flex-col gap-4">
            {sessions.map((session) => (
              <li
                key={session.id}
                className="flex flex-wrap items-center gap-6 rounded-2xl border border-[#2a3a66] bg-[#0c1430]/90 px-8 py-6 shadow-[0_0_24px_rgba(59,158,255,0.15)] backdrop-blur-md"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="mb-1 text-2xl font-semibold text-[#f3f6ff]">{session.title}</h3>
                  <p className="text-base text-[#c9d2ea]">
                    {session.day} · {session.startsAt} · {session.location} · {session.who}
                  </p>
                </div>
                <div className="flex gap-3">
                  <Link
                    to={`/sessions/${session.id}`}
                    className="inline-flex min-h-12 items-center rounded-full bg-[#3b9eff] px-7 text-base font-semibold text-[#060a1a]"
                  >
                    Sign up
                  </Link>
                  <Link
                    to={`/sessions/${session.id}/edit`}
                    className="inline-flex min-h-12 items-center rounded-full border-2 border-[#a87bff] px-6 text-base text-[#f3f6ff]"
                  >
                    Edit
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}
