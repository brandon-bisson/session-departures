import request from 'superagent'
import { Session } from '../../models/session.ts'

const rootUrl = '/api/v1'

// What we send when creating or editing a session (no id – the database makes that)
export type NewSession = Omit<Session, 'id'>

// READ: get all sessions
export async function getSessions(): Promise<Session[]> {
  const res = await request.get(`${rootUrl}/sessions`)
  return res.body
}

// CREATE: add a new session
export async function addSession(session: NewSession) {
  await request.post(`${rootUrl}/sessions`).send(session)
}

// UPDATE: change an existing session
export async function updateSession(id: number, session: NewSession) {
  await request.patch(`${rootUrl}/sessions/${id}`).send(session)
}

// DELETE: remove a session
export async function deleteSession(id: number) {
  await request.delete(`${rootUrl}/sessions/${id}`)
}

// CREATE (signup): add someone's name to a session
export async function addSignup(sessionId: number, name: string) {
  await request.post(`${rootUrl}/sessions/${sessionId}/signups`).send({ name })
}

// A row from the sign_ups table
export interface SignUp {
  id: number
  sessions_id: number
  name: string
}

// READ: who's signed up to one session
export async function getSignups(sessionId: number): Promise<SignUp[]> {
  const res = await request.get(`${rootUrl}/sessions/${sessionId}/signups`)
  return res.body
}
