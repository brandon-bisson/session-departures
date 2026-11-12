export interface SessionData {
  title: string
  topic: string
  starts_at: string
  location: string
}
export interface Sessions extends SessionData {
  id: number
}
export interface SignUpData {
  sessions_id: number
  name: string
}
export interface SignUps extends SignUpData {
  id: number
}
