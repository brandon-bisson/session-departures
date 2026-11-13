export interface Session {
  id: number
  title: string
  topic: string
  starts_at: string // date and time together, e.g. '2026-11-14T09:50:00+13'
  location: string
}
