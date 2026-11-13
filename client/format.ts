const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const pad = (n: number) => String(n).padStart(2, '0')

// Pull the numbers out of '2026-11-14T09:50:00+13'
export function parseStartsAt(startsAt: string) {
	const m = startsAt.match(/(\d{4})-(\d{1,2})-(\d{1,2})[T ](\d{1,2}):(\d{2})/)
	if (!m) return null
	return { year: +m[1], month: +m[2], day: +m[3], hour: +m[4], minute: +m[5] }
}

// 'Sat 14 Nov'
export function prettyDay(startsAt: string) {
	const p = parseStartsAt(startsAt)
	if (!p) return ''
	const weekday = DAYS[new Date(p.year, p.month - 1, p.day).getDay()]
	return `${weekday} ${p.day} ${MONTHS[p.month - 1]}`
}

// '9:50am'
export function prettyTime(startsAt: string) {
	const p = parseStartsAt(startsAt)
	if (!p) return ''
	const suffix = p.hour >= 12 ? 'pm' : 'am'
	const hour = p.hour % 12 === 0 ? 12 : p.hour % 12
	return `${hour}:${pad(p.minute)}${suffix}`
}

// For the date and time boxes on the forms
export function toDateInput(startsAt: string) {
	const p = parseStartsAt(startsAt)
	return p ? `${p.year}-${pad(p.month)}-${pad(p.day)}` : ''
}

export function toTimeInput(startsAt: string) {
	const p = parseStartsAt(startsAt)
	return p ? `${pad(p.hour)}:${pad(p.minute)}` : ''
}

// Join the form's date + time back into the database format
export function joinStartsAt(date: string, time: string) {
	return `${date}T${time}:00+13`
}

// A number we can sort by, so the earliest session comes first
export function sortKey(startsAt: string) {
	const p = parseStartsAt(startsAt)
	return p ? p.year * 1e8 + p.month * 1e6 + p.day * 1e4 + p.hour * 100 + p.minute : 0
}
