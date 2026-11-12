import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { sessions } from '../pretendData.ts'
import Atmosphere from './Atmosphere.tsx'
import SpeedLines from './SpeedLines.tsx'
import Train from './Train.tsx'

const mono = { fontFamily: "'JetBrains Mono', monospace" }
const exo = { fontFamily: "'Exo 2', sans-serif" }

// '2026-11-16' → 'Mon 16 Nov'
function prettyDate(iso: string) {
  if (!iso) return '—'
  return new Date(`${iso}T00:00`).toLocaleDateString('en-NZ', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

// '14:00' → '2:00pm'
function prettyTime(t: string) {
  if (!t) return '—'
  const [h, m] = t.split(':').map(Number)
  const suffix = h >= 12 ? 'pm' : 'am'
  const hour = h % 12 === 0 ? 12 : h % 12
  return `${hour}:${String(m).padStart(2, '0')}${suffix}`
}

const inputClass =
  'min-h-16 rounded-2xl border-2 border-[#3a4f86] bg-[#0b1222] px-6 text-2xl text-[#f3f6ff] placeholder:text-[#6b7799] focus:border-[#a87bff] focus:shadow-[0_0_24px_rgba(168,123,255,0.5)] focus:outline-none [color-scheme:dark]'

export default function EditSession() {
  const { id } = useParams()
  const navigate = useNavigate()
  const session = sessions.find((s) => s.id === Number(id))

  const [form, setForm] = useState({
    title: session?.title ?? '',
    date: session?.date ?? '',
    time: session?.time ?? '',
    location: session?.location ?? '',
  })
  const [message, setMessage] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)

  if (!session) {
    return (
      <main className="min-h-screen bg-[#060a1a] p-12 text-[#eaf0ff]">
        <h1 className="mb-6 text-4xl font-bold">Session not found</h1>
        <Link to="/" className="text-[#7cc4ff] underline">← Back to home</Link>
      </main>
    )
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setMessage('')
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Later: send `form` to PATCH /api/v1/sessions/:id
    setMessage('Timetable updated ✓')
  }

  function handleDelete() {
    // Later: send DELETE /api/v1/sessions/:id
    navigate('/')
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#060a1a] font-[Inter] text-[#eaf0ff]">
      {/* Same world as the other pages */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Atmosphere mountainsTop={150} />
        <SpeedLines />
        <Train top={140} />
      </div>

      <main className="relative mx-auto w-full max-w-[1320px] px-8 pb-24 pt-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={mono} className="flex flex-wrap items-center gap-3 text-base tracking-[0.15em] text-[#b4bfd9]">
          <Link to="/" className="text-[#7cc4ff] hover:text-[#b3dcff]">← HOME</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/sessions/${session.id}`} className="text-[#7cc4ff] hover:text-[#b3dcff]">PLATFORM {session.id}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#e3b2ff]">TIMETABLE CHANGE</span>
        </nav>

        {/* Space for the train to run through */}
        <div className="h-[250px]" />

        <div className="relative">
          {/* pulsing purple glow */}
          <div aria-hidden="true" className="absolute -inset-1 animate-pulse rounded-[36px] bg-[#a87bff]/30 blur-xl" />

          <section
            aria-label="Edit session"
            className="relative flex flex-col overflow-hidden rounded-[32px] border-[3px] border-[#a87bff] bg-[#0c1430]/95 shadow-[0_0_60px_rgba(168,123,255,0.4),inset_0_0_40px_rgba(168,123,255,0.15)] backdrop-blur-md lg:flex-row"
          >
            {/* Form side */}
            <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-7 p-10 lg:p-14">
              <div style={mono} className="flex items-center justify-between text-base tracking-[0.3em] text-[#e3b2ff]">
                <span>TIMETABLE CHANGE</span>
                <span className="rounded-md border-2 border-[#ffc247] px-3 py-1.5 text-[#ffd27a]">EDITING</span>
              </div>

              <h1
                style={exo}
                className="text-5xl font-extrabold italic leading-[1.05] text-[#f3f6ff] [text-shadow:0_0_26px_rgba(168,123,255,0.5)] md:text-6xl"
              >
                Edit session
              </h1>

              <div className="flex flex-col gap-2.5">
                <label htmlFor="title" style={mono} className="text-base tracking-[0.2em] text-[#b4bfd9]">TITLE</label>
                <input id="title" name="title" type="text" value={form.title} onChange={handleChange} required className={inputClass} />
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <div className="flex flex-col gap-2.5">
                  <label htmlFor="date" style={mono} className="text-base tracking-[0.2em] text-[#b4bfd9]">DATE</label>
                  <input id="date" name="date" type="date" value={form.date} onChange={handleChange} required className={inputClass} />
                </div>
                <div className="flex flex-col gap-2.5">
                  <label htmlFor="time" style={mono} className="text-base tracking-[0.2em] text-[#b4bfd9]">DEPARTS</label>
                  <input id="time" name="time" type="time" value={form.time} onChange={handleChange} required className={inputClass} />
                </div>
                <div className="flex flex-col gap-2.5">
                  <label htmlFor="location" style={mono} className="text-base tracking-[0.2em] text-[#b4bfd9]">PLATFORM</label>
                  <input id="location" name="location" type="text" value={form.location} onChange={handleChange} required className={inputClass} />
                </div>
              </div>

              {/* Saved message (read out by screen readers too) */}
              <p aria-live="polite" className="min-h-8 text-xl font-semibold text-[#7cf5e3]">{message}</p>

              {/* Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#22305a] pt-7">
                {confirmDelete ? (
                  <div role="alert" className="flex flex-wrap items-center gap-3">
                    <span className="text-lg font-semibold text-[#ff8fa3]">Delete this session for everyone?</span>
                    <button
                      type="button"
                      onClick={handleDelete}
                      className="min-h-12 rounded-full bg-[#e11d48] px-6 text-lg font-bold text-white shadow-[0_0_20px_rgba(225,29,72,0.6)]"
                    >
                      Yes, delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="min-h-12 rounded-full border-2 border-[#3a4f86] px-6 text-lg text-[#f3f6ff]"
                    >
                      Keep it
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="min-h-12 rounded-full border-2 border-[#ff8fa3] px-6 text-lg font-semibold text-[#ff8fa3] transition hover:bg-[#ff8fa3]/10"
                  >
                    Delete session
                  </button>
                )}

                <div className="flex gap-3">
                  <Link
                    to="/"
                    className="inline-flex min-h-16 items-center rounded-full border-2 border-[#3a4f86] px-8 text-xl text-[#f3f6ff]"
                  >
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    className="min-h-16 rounded-full bg-[#a87bff] px-10 text-2xl font-bold text-[#060a1a] shadow-[0_0_32px_rgba(168,123,255,0.7)] transition hover:-translate-y-1"
                  >
                    Save changes →
                  </button>
                </div>
              </div>
            </form>

            {/* Perforation */}
            <div aria-hidden="true" className="relative hidden border-l-[3px] border-dashed border-[#3a4f86] lg:block">
              <span className="absolute -left-[22px] -top-[22px] h-10 w-10 rounded-full border-[3px] border-[#a87bff] bg-[#060a1a]" />
              <span className="absolute -bottom-[22px] -left-[22px] h-10 w-10 rounded-full border-[3px] border-[#a87bff] bg-[#060a1a]" />
            </div>

            {/* Live departure board preview */}
            <aside
              aria-label="Preview"
              className="flex flex-col gap-5 border-t-[3px] border-dashed border-[#3a4f86] p-10 lg:w-[360px] lg:border-t-0"
            >
              <span style={mono} className="text-base tracking-[0.25em] text-[#b4bfd9]">LIVE PREVIEW</span>
              <div className="flex flex-col gap-4 rounded-2xl border-2 border-[#22305a] bg-[#060a1a]/70 p-6">
                <div style={mono} className="text-2xl font-bold leading-snug text-[#ffd27a] [text-shadow:0_0_14px_rgba(255,194,71,0.6)]">
                  {form.title || 'Untitled session'}
                </div>
                {[
                  ['DATE', prettyDate(form.date)],
                  ['DEPARTS', prettyTime(form.time)],
                  ['PLATFORM', form.location || '—'],
                  ['DRIVER', session.host],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 border-t border-[#22305a] pt-3">
                    <span style={mono} className="text-sm tracking-[0.2em] text-[#b4bfd9]">{label}</span>
                    <span style={mono} className="text-xl font-bold text-[#7cf5e3]">{value}</span>
                  </div>
                ))}
              </div>
              <p className="text-base text-[#c9d2ea]">
                {session.signups.length} passenger{session.signups.length === 1 ? '' : 's'} will see this change.
              </p>
              <Link
                to={`/sessions/${session.id}`}
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-[#3b9eff] px-6 text-base font-semibold text-[#f3f6ff] transition hover:shadow-[0_0_18px_rgba(59,158,255,0.6)]"
              >
                View boarding pass
              </Link>
            </aside>
          </section>
        </div>
      </main>
    </div>
  )
}
