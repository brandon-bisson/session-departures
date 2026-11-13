import type React from 'react'
import { Link } from 'react-router'
import NeonBackground from './NeonBackground.tsx'
import { useSessions } from '../hooks/useSessions.ts'
import { prettyDay, prettyTime, sortKey } from '../format.ts'

const exo = { fontFamily: "'Exo 2', sans-serif" }
const mono = { fontFamily: "'JetBrains Mono', monospace" }

// One split-flap tile on the departure board
function FlapTile({ ch, teal }: { ch: string; teal?: boolean }) {
  const blank = ch === ' '
  return (
    <span
      className="relative flex h-16 w-11 items-center justify-center rounded-md border text-4xl font-bold sm:h-[118px] sm:w-[84px] sm:rounded-lg sm:text-[82px]"
      style={{
        ...mono,
        background: blank ? '#0b1222' : '#131d3c',
        borderColor: teal ? '#2fe0c8' : '#22305a',
        color: teal ? '#7cf5e3' : '#ffd27a',
        textShadow: teal ? '0 0 14px rgba(47,224,200,0.7)' : '0 0 14px rgba(255,194,71,0.6)',
        boxShadow: teal
          ? '0 8px 18px rgba(0,0,0,0.5), 0 0 22px rgba(47,224,200,0.35)'
          : '0 8px 18px rgba(0,0,0,0.5), 0 0 18px rgba(255,194,71,0.15)',
      }}
    >
      {blank ? '' : ch}
      <span className="absolute inset-x-0 top-1/2 h-0.5 bg-[#060a1a]" />
    </span>
  )
}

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
  // Get the real sessions from the database
  const { data, isPending, isError } = useSessions()

  // Earliest session first
  const sessions = [...(data ?? [])].sort((a, b) => sortKey(a.starts_at) - sortKey(b.starts_at))
  const next = sessions[0]

  const tiles = [
    { title: 'Create a Session', button: 'Start', to: '/sessions/new', color: '#3b9eff', icon: 'plus', tilt: 12 },
    { title: 'Sign Up', button: 'Join', to: next ? `/sessions/${next.id}` : '#sessions', color: '#a87bff', icon: 'user', tilt: 0 },
    { title: 'Edit Session', button: 'Update', to: next ? `/sessions/${next.id}/edit` : '#sessions', color: '#ffc247', icon: 'pen', tilt: -12 },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#060a1a] font-[Inter] text-[#eaf0ff]">
      <NeonBackground />

      <main className="relative mx-auto w-full max-w-[1200px] px-8 pb-40 pt-14">
        {/* 1. Departure board heading */}
        <section className="flex flex-col items-center gap-3 sm:gap-4">
          <div style={mono} className="mb-1 flex flex-wrap items-center justify-center gap-4 text-sm tracking-[0.3em] text-[#ffd27a]">
            <span className="rounded border border-[#ffc247] px-3 py-1.5">PLATFORM 1</span>
            <span>NAU MAI · HAERE MAI</span>
          </div>
          <h1 className="flex flex-col items-center gap-3 sm:gap-4">
            <span className="sr-only">The Best Team</span>
            <span aria-hidden="true" className="flex gap-1.5 sm:gap-2">
              {'THE BEST'.split('').map((ch, i) => <FlapTile key={i} ch={ch} />)}
            </span>
            <span aria-hidden="true" className="flex gap-1.5 sm:gap-2">
              {'TEAM'.split('').map((ch, i) => <FlapTile key={i} ch={ch} teal />)}
            </span>
          </h1>
        </section>

        {/* 2. Page tiles */}
        <div className="relative z-10 mb-10 mt-64 grid grid-cols-1 gap-10 [perspective:1200px] md:grid-cols-3">
          {tiles.map((tile) => (
            <Link key={tile.title} to={tile.to} className="group relative block">
              <div
                className="relative flex h-80 flex-col items-center justify-end gap-6 overflow-hidden rounded-[28px] border-2 p-8 text-center backdrop-blur-md transition duration-300 [transform:rotateY(var(--tilt))] group-hover:[transform:rotateY(0deg)_translateY(-10px)]"
                style={
                  {
                    '--tilt': `${tile.tilt}deg`,
                    borderColor: tile.color,
                    background: `linear-gradient(180deg, ${tile.color}55 0%, #0c1430 75%)`,
                    boxShadow: `0 0 40px ${tile.color}66, inset 0 0 30px ${tile.color}33`,
                  } as React.CSSProperties
                }
              >
                <svg aria-hidden="true" className="absolute inset-x-0 top-10 w-full opacity-40" viewBox="0 0 300 120" fill="none">
                  <path d="M0 120 L70 50 L110 85 L170 20 L230 80 L260 60 L300 100 L300 120 Z" fill={tile.color} fillOpacity="0.35" />
                  <path d="M150 38 L170 20 L188 38" stroke="#ffffff" strokeWidth="3" />
                </svg>
                <div className="relative">
                  <TileIcon name={tile.icon} color="#ffffff" />
                </div>
                <span className="relative text-3xl font-bold text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.6)]">{tile.title}</span>
                <span
                  className="relative inline-flex min-h-12 items-center gap-3 rounded-full border-2 bg-[#060a1a]/70 px-8 text-lg font-semibold text-white transition-all group-hover:gap-5"
                  style={{ borderColor: tile.color, boxShadow: `0 0 18px ${tile.color}88` }}
                >
                  {tile.button} <span aria-hidden="true">→</span>
                </span>
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-6 left-8 right-8 h-8 rounded-full blur-xl"
                style={{ backgroundColor: tile.color, opacity: 0.5 }}
              />
            </Link>
          ))}
        </div>

        {/* 3. Browse button */}
        <div className="mb-20 flex justify-center">
          <a
            href="#sessions"
            className="inline-flex min-h-14 items-center gap-4 rounded-full border-2 border-[#2fe0c8] bg-[#060a1a]/80 px-12 text-2xl font-semibold text-white shadow-[0_0_28px_rgba(47,224,200,0.5)] backdrop-blur-md transition-all hover:gap-6"
          >
            Browse Sessions <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* 4. Sessions list – from the database */}
        <section id="sessions" className="scroll-mt-8">
          <h2 style={exo} className="mb-6 text-4xl font-extrabold italic text-[#f3f6ff]">
            Upcoming Sessions
          </h2>

          {isPending && <p className="text-xl text-[#c9d2ea]">Loading sessions…</p>}
          {isError && <p className="text-xl text-[#ff8fa3]">Couldn&apos;t load sessions. Is the server running?</p>}
          {!isPending && !isError && sessions.length === 0 && (
            <p className="text-xl text-[#c9d2ea]">No sessions yet. Create the first one!</p>
          )}

          <ul className="flex flex-col gap-4">
            {sessions.map((session) => (
              <li
                key={session.id}
                className="flex flex-wrap items-center gap-6 rounded-2xl border border-[#2a3a66] bg-[#0c1430]/90 px-8 py-6 shadow-[0_0_24px_rgba(59,158,255,0.15)] backdrop-blur-md"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="mb-1 text-2xl font-semibold text-[#f3f6ff]">{session.title}</h3>
                  <p className="text-base text-[#c9d2ea]">
                    {prettyDay(session.starts_at)} · {prettyTime(session.starts_at)} · {session.location}
                  </p>
                  {session.topic && <p className="mt-1 text-base text-[#9fb0d4]">{session.topic}</p>}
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
