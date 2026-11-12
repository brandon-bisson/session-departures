import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { sessions } from '../pretendData.ts'
import Atmosphere from './Atmosphere.tsx'
import SpeedLines from './SpeedLines.tsx'
import Train from './Train.tsx'

const mono = { fontFamily: "'JetBrains Mono', monospace" }
const exo = { fontFamily: "'Exo 2', sans-serif" }

// Seat numbers: A1–A4, B1–B4, ...
function seatFor(index: number) {
  const row = 'ABCDEFGHIJ'.charAt(Math.floor(index / 4))
  return `${row}${(index % 4) + 1}`
}

export default function SessionDetail() {
  const { id } = useParams()
  const session = sessions.find((s) => s.id === Number(id))

  const [name, setName] = useState('')
  const [added, setAdded] = useState<string[]>([])

  if (!session) {
    return (
      <main className="min-h-screen bg-[#060a1a] p-12 text-[#eaf0ff]">
        <h1 className="mb-6 text-4xl font-bold">Session not found</h1>
        <Link to="/" className="text-[#7cc4ff] underline">← Back to home</Link>
      </main>
    )
  }

  const passengers = [...session.signups, ...added]

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    setAdded([...added, trimmed])
    setName('')
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#060a1a] font-[Inter] text-[#eaf0ff]">
      {/* Same world as the home page, with the train running higher */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Atmosphere mountainsTop={150} />
        <SpeedLines />
        <Train top={140} />
      </div>

      <main className="relative mx-auto w-full max-w-[1100px] px-8 pb-20 pt-9">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={mono} className="flex items-center gap-3 text-sm tracking-[0.15em] text-[#b4bfd9]">
          <Link to="/" className="text-[#7cc4ff] hover:text-[#b3dcff]">← HOME</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#ffd27a]">PLATFORM {session.id} · NOW BOARDING</span>
        </nav>

        {/* Space for the train to run through */}
        <div className="h-[260px]" />

        {/* Boarding pass */}
        <section
          aria-label="Boarding pass"
          className="relative flex flex-col overflow-hidden rounded-3xl border-2 border-[#3b9eff] bg-[#0c1430]/90 shadow-[0_0_44px_rgba(59,158,255,0.35),inset_0_0_30px_rgba(59,158,255,0.15)] backdrop-blur-md md:flex-row"
        >
          {/* Main part of the ticket */}
          <div className="flex flex-1 flex-col gap-6 p-9">
            <div style={mono} className="flex items-center justify-between text-sm tracking-[0.25em] text-[#ffd27a]">
              <span>BOARDING PASS</span>
              <span className="rounded border border-[#2fe0c8] px-2.5 py-1 text-[#7cf5e3]">ON TIME</span>
            </div>

            <h1 style={exo} className="text-5xl font-extrabold italic leading-tight text-[#f3f6ff] [text-shadow:0_0_20px_rgba(59,158,255,0.45)]">
              {session.title}
            </h1>

            <dl className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {[
                ['DATE', session.day],
                ['DEPARTS', session.startsAt],
                ['PLATFORM', session.location],
                ['DRIVER', session.host],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt style={mono} className="text-xs tracking-[0.15em] text-[#b4bfd9]">{label}</dt>
                  <dd className="mt-1 text-xl font-semibold">{value}</dd>
                </div>
              ))}
            </dl>

            {/* Passengers */}
            <div>
              <h2 style={mono} className="mb-3 text-[13px] tracking-[0.2em] text-[#b4bfd9]">PASSENGERS ON BOARD</h2>
              {passengers.length === 0 ? (
                <p className="text-[#c9d2ea]">No one on board yet. Be the first!</p>
              ) : (
                <ul aria-live="polite" className="flex flex-wrap gap-2.5">
                  {passengers.map((person, i) => {
                    const isNew = i >= session.signups.length
                    return (
                      <li
                        key={`${person}-${i}`}
                        className="flex items-center gap-2.5 rounded-full border-[1.5px] py-2 pl-2 pr-3.5"
                        style={{
                          borderColor: isNew ? '#2fe0c8' : '#3a4f86',
                          background: isNew ? 'rgba(47,224,200,0.12)' : 'rgba(19,29,60,0.9)',
                          boxShadow: isNew ? '0 0 14px rgba(47,224,200,0.45)' : 'none',
                        }}
                      >
                        <span style={mono} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#ffc247] bg-[#131d3c] text-xs font-bold text-[#ffd27a]">
                          {seatFor(i)}
                        </span>
                        <span className="font-semibold text-[#f3f6ff]">{person}</span>
                        {isNew && <span className="text-xs font-bold text-[#7cf5e3]">✓ JUST BOARDED</span>}
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            {/* Sign up form */}
            <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3.5 pt-1">
              <div className="flex min-w-[260px] flex-1 flex-col gap-2">
                <label htmlFor="your-name" style={mono} className="text-[13px] tracking-[0.15em] text-[#b4bfd9]">
                  YOUR NAME
                </label>
                <input
                  id="your-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Josh"
                  className="min-h-[52px] rounded-xl border-[1.5px] border-[#3a4f86] bg-[#0b1222] px-4 text-lg text-[#f3f6ff] placeholder:text-[#6b7799] focus:border-[#3b9eff] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="min-h-[52px] rounded-full bg-[#3b9eff] px-8 text-lg font-bold text-[#060a1a] shadow-[0_0_24px_rgba(59,158,255,0.6)] transition hover:-translate-y-0.5"
              >
                Board this session →
              </button>
            </form>
          </div>

          {/* Perforation with ticket notches */}
          <div aria-hidden="true" className="relative hidden border-l-2 border-dashed border-[#3a4f86] md:block">
            <span className="absolute -left-[17px] -top-[17px] h-8 w-8 rounded-full border-2 border-[#3b9eff] bg-[#060a1a]" />
            <span className="absolute -bottom-[17px] -left-[17px] h-8 w-8 rounded-full border-2 border-[#3b9eff] bg-[#060a1a]" />
          </div>

          {/* Stub */}
          <div className="flex flex-col items-center justify-center gap-3.5 border-t-2 border-dashed border-[#3a4f86] p-8 text-center md:w-[230px] md:border-t-0">
            <span style={mono} className="text-xs tracking-[0.2em] text-[#b4bfd9]">ON BOARD</span>
            <span style={mono} className="text-[84px] font-bold leading-none text-[#ffd27a] [text-shadow:0_0_18px_rgba(255,194,71,0.6)]">
              {passengers.length}
            </span>
            <span className="text-sm text-[#c9d2ea]">passengers</span>
            {/* barcode */}
            <svg aria-hidden="true" width="150" height="46" viewBox="0 0 150 46" fill="#7cc4ff">
              {[0, 7, 12, 20, 26, 31, 40, 46, 51, 58, 64, 72, 77, 84, 90, 99, 104, 111, 117, 125, 130, 137, 143].map((x, i) => (
                <rect key={x} x={x} y="0" width={[3, 1, 4, 2][i % 4]} height="46" />
              ))}
            </svg>
            <Link
              to="/"
              className="mt-1.5 inline-flex min-h-11 items-center rounded-full border-[1.5px] border-[#a87bff] px-4 text-sm text-[#f3f6ff]"
            >
              Back to sessions
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
