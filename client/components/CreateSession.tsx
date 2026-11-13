import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import Atmosphere from './Atmosphere.tsx'
import SpeedLines from './SpeedLines.tsx'
import Train from './Train.tsx'
import { useAddSession } from '../hooks/useSessions.ts'
import { joinStartsAt, prettyDay, prettyTime } from '../format.ts'

const mono = { fontFamily: "'JetBrains Mono', monospace" }
const exo = { fontFamily: "'Exo 2', sans-serif" }

const inputClass =
  'min-h-16 rounded-2xl border-2 border-[#3a4f86] bg-[#0b1222] px-6 text-2xl text-[#f3f6ff] placeholder:text-[#6b7799] focus:border-[#ffc247] focus:shadow-[0_0_24px_rgba(255,194,71,0.45)] focus:outline-none [color-scheme:dark]'

export default function CreateSession() {
  const navigate = useNavigate()
  const addSession = useAddSession()
  const [form, setForm] = useState({ title: '', topic: '', date: '', time: '', location: '' })

  const ready = Boolean(form.title.trim() && form.date && form.time && form.location.trim())

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!ready) return
    addSession.mutate(
      {
        title: form.title.trim(),
        topic: form.topic.trim(),
        starts_at: joinStartsAt(form.date, form.time),
        location: form.location.trim(),
      },
      { onSuccess: () => navigate('/') },
    )
  }

  const previewStartsAt = form.date && form.time ? joinStartsAt(form.date, form.time) : ''
  const boardLetters = (form.title.toUpperCase() || 'NEW SESSION').slice(0, 14).split('')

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
          <span className="text-[#ffd27a]">NEW DEPARTURE</span>
        </nav>

        <div className="h-[250px]" />

        <div className="relative">
          <div aria-hidden="true" className="absolute -inset-1 animate-pulse rounded-[36px] bg-[#ffc247]/25 blur-xl" />

          <section
            aria-label="Create a session"
            className="relative flex flex-col overflow-hidden rounded-[32px] border-[3px] border-[#ffc247] bg-[#0c1430]/95 shadow-[0_0_60px_rgba(255,194,71,0.35),inset_0_0_40px_rgba(255,194,71,0.12)] backdrop-blur-md lg:flex-row"
          >
            {/* Form side */}
            <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-7 p-10 lg:p-14">
              <div style={mono} className="flex items-center justify-between text-base tracking-[0.3em] text-[#ffd27a]">
                <span>NEW DEPARTURE</span>
                <span className="rounded-md border-2 border-[#2fe0c8] px-3 py-1.5 text-[#7cf5e3]">SCHEDULING</span>
              </div>

              <h1 style={exo} className="text-5xl font-extrabold italic leading-[1.05] text-[#f3f6ff] [text-shadow:0_0_26px_rgba(255,194,71,0.45)] md:text-6xl">
                Create a session
              </h1>

              <div className="flex flex-col gap-2.5">
                <label htmlFor="title" style={mono} className="text-base tracking-[0.2em] text-[#b4bfd9]">TITLE</label>
                <input id="title" name="title" type="text" value={form.title} onChange={handleChange} placeholder="e.g. React Query deep dive" required className={inputClass} />
              </div>

              <div className="flex flex-col gap-2.5">
                <label htmlFor="topic" style={mono} className="text-base tracking-[0.2em] text-[#b4bfd9]">TOPIC</label>
                <input id="topic" name="topic" type="text" value={form.topic} onChange={handleChange} placeholder="What will you work on?" className={inputClass} />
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
                  <input id="location" name="location" type="text" value={form.location} onChange={handleChange} placeholder="e.g. Room 2" required className={inputClass} />
                </div>
              </div>

              <p aria-live="polite" className="min-h-8 text-xl font-semibold">
                {addSession.isPending && <span className="text-[#7cf5e3]">Scheduling…</span>}
                {addSession.isError && <span className="text-[#ff8fa3]">Couldn&apos;t create the session. Please try again.</span>}
              </p>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t-2 border-[#22305a] pt-7">
                <Link to="/" className="inline-flex min-h-16 items-center rounded-full border-2 border-[#3a4f86] px-8 text-xl text-[#f3f6ff]">
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={!ready || addSession.isPending}
                  className="min-h-16 rounded-full px-10 text-2xl font-bold transition disabled:cursor-not-allowed enabled:hover:-translate-y-1"
                  style={{
                    background: ready ? '#ffc247' : '#22305a',
                    color: ready ? '#060a1a' : '#8a96b8',
                    boxShadow: ready ? '0 0 32px rgba(255,194,71,0.65)' : 'none',
                  }}
                >
                  Create session →
                </button>
              </div>
            </form>

            {/* Perforation */}
            <div aria-hidden="true" className="relative hidden border-l-[3px] border-dashed border-[#3a4f86] lg:block">
              <span className="absolute -left-[22px] -top-[22px] h-10 w-10 rounded-full border-[3px] border-[#ffc247] bg-[#060a1a]" />
              <span className="absolute -bottom-[22px] -left-[22px] h-10 w-10 rounded-full border-[3px] border-[#ffc247] bg-[#060a1a]" />
            </div>

            {/* Live departure board preview */}
            <aside aria-label="Preview" className="flex flex-col gap-5 border-t-[3px] border-dashed border-[#3a4f86] p-10 lg:w-[380px] lg:border-t-0">
              <span style={mono} className="text-base tracking-[0.25em] text-[#b4bfd9]">LIVE PREVIEW</span>
              <div className="flex flex-col gap-4 rounded-2xl border-2 border-[#22305a] bg-[#060a1a]/70 p-5">
                <div aria-hidden="true" className="flex flex-wrap gap-1">
                  {boardLetters.map((ch, i) => (
                    <span
                      key={i}
                      style={mono}
                      className="relative flex h-10 w-7 items-center justify-center rounded border border-[#22305a] text-lg font-bold text-[#ffd27a] [text-shadow:0_0_10px_rgba(255,194,71,0.6)]"
                    >
                      {ch === ' ' ? '' : ch}
                      <span className="absolute inset-x-0 top-1/2 h-px bg-[#060a1a]" />
                    </span>
                  ))}
                </div>
                <p className="sr-only">{form.title || 'New session'}</p>
                {form.topic && <p className="text-base text-[#c9d2ea]">{form.topic}</p>}
                {[
                  ['DATE', previewStartsAt ? prettyDay(previewStartsAt) : '—'],
                  ['DEPARTS', previewStartsAt ? prettyTime(previewStartsAt) : '—'],
                  ['PLATFORM', form.location || '—'],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 border-t border-[#22305a] pt-3">
                    <span style={mono} className="text-sm tracking-[0.2em] text-[#b4bfd9]">{label}</span>
                    <span style={mono} className="text-xl font-bold text-[#7cf5e3]">{value}</span>
                  </div>
                ))}
              </div>
              <p className="text-base text-[#c9d2ea]">
                {ready ? 'All set. Ready to depart!' : 'Fill in the title, date, time and platform to create it.'}
              </p>
            </aside>
          </section>
        </div>
      </main>
    </div>
  )
}
