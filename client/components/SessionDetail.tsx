import { useState } from 'react'
import { Link, useParams } from 'react-router'
import Atmosphere from './Atmosphere.tsx'
import SpeedLines from './SpeedLines.tsx'
import Train from './Train.tsx'
import { useSessions, useSignups, useAddSignup } from '../hooks/useSessions.ts'
import { prettyDay, prettyTime } from '../format.ts'

const mono = { fontFamily: "'JetBrains Mono', monospace" }
const exo = { fontFamily: "'Exo 2', sans-serif" }

// Seat numbers: A1–A4, B1–B4, ...
function seatFor(index: number) {
  const row = 'ABCDEFGHIJ'.charAt(Math.floor(index / 4))
  return `${row}${(index % 4) + 1}`
}

export default function SessionDetail() {
  const { id } = useParams()
  const sessionId = Number(id)

  // Real data from the database
  const sessions = useSessions()
  const signups = useSignups(sessionId)
  const addSignup = useAddSignup()

  const session = sessions.data?.find((s) => s.id === sessionId)
  const passengers = signups.data ?? []

  const [name, setName] = useState('')
  const [justBoarded, setJustBoarded] = useState<string[]>([])
  const [welcome, setWelcome] = useState('')

  const canBoard = name.trim().length > 0 && !addSignup.isPending

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    const seat = seatFor(passengers.length)
    addSignup.mutate(
      { sessionId, name: trimmed },
      {
        onSuccess: () => {
          setJustBoarded([...justBoarded, trimmed])
          setWelcome(`Welcome aboard, ${trimmed}! Your seat is ${seat}.`)
          setName('')
        },
      },
    )
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#060a1a] font-[Inter] text-[#eaf0ff]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Atmosphere mountainsTop={150} />
        <SpeedLines />
        <Train top={140} />
      </div>

      <main className="relative mx-auto w-full max-w-[1320px] px-8 pb-24 pt-10">
        <nav aria-label="Breadcrumb" style={mono} className="flex items-center gap-3 text-base tracking-[0.15em] text-[#b4bfd9]">
          <Link to="/" className="text-[#7cc4ff] hover:text-[#b3dcff]">← HOME</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#ffd27a]">PLATFORM {sessionId} · NOW BOARDING</span>
        </nav>

        <div className="h-[250px]" />

        {sessions.isPending && <p className="text-2xl">Loading session…</p>}
        {sessions.isError && <p className="text-2xl text-[#ff8fa3]">Couldn&apos;t load the session. Is the server running?</p>}
        {!sessions.isPending && !sessions.isError && !session && (
          <p className="text-2xl">
            Session not found. <Link to="/" className="text-[#7cc4ff] underline">Back to home</Link>
          </p>
        )}

        {session && (
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-1 animate-pulse rounded-[36px] bg-[#3b9eff]/30 blur-xl" />

            <section
              aria-label="Boarding pass"
              className="relative flex flex-col overflow-hidden rounded-[32px] border-[3px] border-[#3b9eff] bg-[#0c1430]/95 shadow-[0_0_60px_rgba(59,158,255,0.4),inset_0_0_40px_rgba(59,158,255,0.15)] backdrop-blur-md lg:flex-row"
            >
              {/* Main part of the ticket */}
              <div className="flex flex-1 flex-col gap-8 p-10 lg:p-14">
                <div style={mono} className="flex items-center justify-between text-base tracking-[0.3em] text-[#ffd27a]">
                  <span>BOARDING PASS</span>
                  <span className="rounded-md border-2 border-[#2fe0c8] px-3 py-1.5 text-[#7cf5e3]">ON TIME</span>
                </div>

                <div>
                  <h1 style={exo} className="text-5xl font-extrabold italic leading-[1.05] text-[#f3f6ff] [text-shadow:0_0_26px_rgba(59,158,255,0.5)] md:text-7xl">
                    {session.title}
                  </h1>
                  {session.topic && <p className="mt-4 text-xl text-[#c9d2ea]">{session.topic}</p>}
                </div>

                <dl className="grid grid-cols-1 gap-6 rounded-2xl border border-[#2a3a66] bg-[#060a1a]/50 p-6 sm:grid-cols-3">
                  {[
                    ['DATE', prettyDay(session.starts_at)],
                    ['DEPARTS', prettyTime(session.starts_at)],
                    ['PLATFORM', session.location],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt style={mono} className="text-sm tracking-[0.2em] text-[#b4bfd9]">{label}</dt>
                      <dd className="mt-2 text-2xl font-bold text-white md:text-3xl">{value}</dd>
                    </div>
                  ))}
                </dl>

                {/* Passengers – from the sign_ups table */}
                <div>
                  <h2 style={mono} className="mb-4 text-base tracking-[0.25em] text-[#b4bfd9]">PASSENGERS ON BOARD</h2>
                  {signups.isPending && <p className="text-xl text-[#c9d2ea]">Checking who&apos;s on board…</p>}
                  {!signups.isPending && passengers.length === 0 && (
                    <p className="text-xl text-[#c9d2ea]">No one on board yet. Be the first!</p>
                  )}
                  <ul className="flex flex-wrap gap-3.5">
                    {passengers.map((p, i) => {
                      const isNew = justBoarded.includes(p.name)
                      return (
                        <li
                          key={p.id}
                          className="flex items-center gap-3.5 rounded-full border-2 py-2.5 pl-2.5 pr-5"
                          style={{
                            borderColor: isNew ? '#2fe0c8' : '#3a4f86',
                            background: isNew ? 'rgba(47,224,200,0.14)' : 'rgba(19,29,60,0.9)',
                            boxShadow: isNew ? '0 0 20px rgba(47,224,200,0.5)' : 'none',
                          }}
                        >
                          <span style={mono} className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#ffc247] bg-[#131d3c] text-base font-bold text-[#ffd27a]">
                            {seatFor(i)}
                          </span>
                          <span className="text-xl font-semibold text-[#f3f6ff]">{p.name}</span>
                          {isNew && <span className="text-sm font-bold text-[#7cf5e3]">✓ JUST BOARDED</span>}
                        </li>
                      )
                    })}
                  </ul>
                </div>

                <p aria-live="polite" className="min-h-8 text-xl font-semibold">
                  {addSignup.isPending && <span className="text-[#7cf5e3]">Boarding…</span>}
                  {!addSignup.isPending && welcome && <span className="text-[#7cf5e3]">{welcome}</span>}
                  {addSignup.isError && <span className="text-[#ff8fa3]">Couldn&apos;t sign you up. Please try again.</span>}
                </p>

                {/* Sign up form */}
                <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-4">
                  <div className="flex min-w-[280px] flex-1 flex-col gap-2.5">
                    <label htmlFor="your-name" style={mono} className="text-base tracking-[0.2em] text-[#b4bfd9]">YOUR NAME</label>
                    <input
                      id="your-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Josh"
                      className="min-h-16 rounded-2xl border-2 border-[#3a4f86] bg-[#0b1222] px-6 text-2xl text-[#f3f6ff] placeholder:text-[#6b7799] focus:border-[#3b9eff] focus:shadow-[0_0_24px_rgba(59,158,255,0.5)] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!canBoard}
                    className="min-h-16 rounded-full px-10 text-2xl font-bold transition disabled:cursor-not-allowed enabled:hover:-translate-y-1"
                    style={{
                      background: canBoard ? '#3b9eff' : '#22305a',
                      color: canBoard ? '#060a1a' : '#8a96b8',
                      boxShadow: canBoard ? '0 0 32px rgba(59,158,255,0.7)' : 'none',
                    }}
                  >
                    Board this session →
                  </button>
                </form>
              </div>

              {/* Perforation */}
              <div aria-hidden="true" className="relative hidden border-l-[3px] border-dashed border-[#3a4f86] lg:block">
                <span className="absolute -left-[22px] -top-[22px] h-10 w-10 rounded-full border-[3px] border-[#3b9eff] bg-[#060a1a]" />
                <span className="absolute -bottom-[22px] -left-[22px] h-10 w-10 rounded-full border-[3px] border-[#3b9eff] bg-[#060a1a]" />
              </div>

              {/* Stub */}
              <div className="flex flex-col items-center justify-center gap-4 border-t-[3px] border-dashed border-[#3a4f86] p-10 text-center lg:w-[300px] lg:border-t-0">
                <span style={mono} className="text-base tracking-[0.25em] text-[#b4bfd9]">ON BOARD</span>
                <span style={mono} className="text-[120px] font-bold leading-none text-[#ffd27a] [text-shadow:0_0_24px_rgba(255,194,71,0.65)]">
                  {passengers.length}
                </span>
                <span className="text-lg text-[#c9d2ea]">passengers</span>
                <svg aria-hidden="true" width="200" height="60" viewBox="0 0 150 46" fill="#7cc4ff">
                  {[0, 7, 12, 20, 26, 31, 40, 46, 51, 58, 64, 72, 77, 84, 90, 99, 104, 111, 117, 125, 130, 137, 143].map((x, i) => (
                    <rect key={x} x={x} y="0" width={[3, 1, 4, 2][i % 4]} height="46" />
                  ))}
                </svg>
                <Link
                  to={`/sessions/${sessionId}/edit`}
                  className="inline-flex min-h-12 items-center rounded-full border-2 border-[#a87bff] px-6 text-base font-semibold text-[#f3f6ff] transition hover:shadow-[0_0_18px_rgba(168,123,255,0.6)]"
                >
                  Edit session
                </Link>
                <Link to="/" className="text-base text-[#7cc4ff] underline">Back to sessions</Link>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  )
}