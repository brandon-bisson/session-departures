import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { sessions } from '../pretendData.ts'
import Atmosphere from './Atmosphere.tsx'
import SpeedLines from './SpeedLines.tsx'
import Train from './Train.tsx'

const mono = { fontFamily: "'JetBrains Mono', monospace" }
const exo = { fontFamily: "'Exo 2', sans-serif" }

function prettyDate(iso: string) {
	if (!iso) return '—'
	return new Date(`${iso}T00:00`).toLocaleDateString('en-NZ', {
		weekday: 'short',
		day: 'numeric',
		month: 'short',
	})
}

function prettyTime(time: string) {
	if (!time) return '—'
	const [hours, minutes] = time.split(':').map(Number)
	const suffix = hours >= 12 ? 'pm' : 'am'
	const hour = hours % 12 || 12
	return `${hour}:${String(minutes).padStart(2, '0')}${suffix}`
}

const inputClass =
	'min-h-16 rounded-2xl border-2 border-[#3a4f86] bg-[#0b1222] px-6 text-2xl text-[#f3f6ff] placeholder:text-[#6b7799] focus:border-[#ffc247] focus:shadow-[0_0_24px_rgba(255,194,71,0.45)] focus:outline-none [color-scheme:dark]'

export default function CreateSession() {
	const navigate = useNavigate()
	const [form, setForm] = useState({ title: '', date: '', time: '', location: '', host: '' })
	const ready = Boolean(form.title.trim() && form.date && form.time && form.location.trim())

	function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
		setForm({ ...form, [event.target.name]: event.target.value })
	}

	function handleSubmit(event: React.FormEvent) {
		event.preventDefault()
		if (!ready) return

		const nextId = Math.max(0, ...sessions.map((session) => session.id)) + 1
		const host = form.host.trim() || 'TBC'
		sessions.push({
			id: nextId,
			title: form.title.trim(),
			date: form.date,
			time: form.time,
			day: prettyDate(form.date),
			startsAt: prettyTime(form.time),
			location: form.location.trim(),
			host,
			who: `Hosted by ${host}`,
			signups: [],
		})
		navigate('/')
	}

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

							<div className="grid gap-6 md:grid-cols-2">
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
								<div className="flex flex-col gap-2.5">
									<label htmlFor="host" style={mono} className="text-base tracking-[0.2em] text-[#b4bfd9]">DRIVER (HOST)</label>
									<input id="host" name="host" type="text" value={form.host} onChange={handleChange} placeholder="e.g. Kathleen" className={inputClass} />
								</div>
							</div>

							<div className="flex flex-wrap items-center justify-end gap-3 border-t-2 border-[#22305a] pt-7">
								<Link to="/" className="inline-flex min-h-16 items-center rounded-full border-2 border-[#3a4f86] px-8 text-xl text-[#f3f6ff]">
									Cancel
								</Link>
								<button
									type="submit"
									disabled={!ready}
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

						<div aria-hidden="true" className="relative hidden border-l-[3px] border-dashed border-[#3a4f86] lg:block">
							<span className="absolute -left-[22px] -top-[22px] h-10 w-10 rounded-full border-[3px] border-[#ffc247] bg-[#060a1a]" />
							<span className="absolute -bottom-[22px] -left-[22px] h-10 w-10 rounded-full border-[3px] border-[#ffc247] bg-[#060a1a]" />
						</div>

						<aside aria-label="Preview" className="flex flex-col gap-5 border-t-[3px] border-dashed border-[#3a4f86] p-10 lg:w-[380px] lg:border-t-0">
							<span style={mono} className="text-base tracking-[0.25em] text-[#b4bfd9]">LIVE PREVIEW</span>

							<div className="flex flex-col gap-4 rounded-2xl border-2 border-[#22305a] bg-[#060a1a]/70 p-5">
								<div aria-hidden="true" className="flex flex-wrap gap-1">
									{boardLetters.map((character, index) => (
										<span
											key={index}
											style={mono}
											className="relative flex h-10 w-7 items-center justify-center rounded border border-[#22305a] text-lg font-bold text-[#ffd27a] [text-shadow:0_0_10px_rgba(255,194,71,0.6)]"
										>
											{character === ' ' ? '' : character}
											<span className="absolute inset-x-0 top-1/2 h-px bg-[#060a1a]" />
										</span>
									))}
								</div>
								<p className="sr-only">{form.title || 'New session'}</p>

								{[
									['DATE', prettyDate(form.date)],
									['DEPARTS', prettyTime(form.time)],
									['PLATFORM', form.location || '—'],
									['DRIVER', form.host || '—'],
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
