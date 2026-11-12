import db from './connection.ts'
import type {
  Sessions,
  SessionData,
  SignUps,
  SignUpData,
} from '../../models/sessions.ts'

export function getSessions(): Promise<Sessions[]> {
  return db('sessions').select('*').orderBy('starts_at').orderBy('id')
}
export function getSessionsById(id: number): Promise<Sessions | undefined> {
  return db('sessions').where({ id }).first()
}
export async function createSession(data: SessionData) {
  const [id] = await db('sessions').insert(data)
  return getSessionsById(id)
}
export async function updateSessions(id: number, data: SessionData) {
  await db('sessions').where({ id }).update(data)
  return getSessionsById(id)
}
export function deleteSessions(id: number) {
  return db('sessions').where({ id }).del()
}
export function getSignUps(sessionId?: number): Promise<SignUps[]> {
  const query = db('sign_ups').select('*').orderBy('id')
  return sessionId === undefined ? query : query.where('sessions_id', sessionId)
}
export function getSignUp(id: number): Promise<SignUps | undefined> {
  return db('sign_ups').where({ id }).first()
}
export async function createSignup(data: SignUpData) {
  const [id] = await db('sign_ups').insert(data)
  return getSignUps(data.sessions_id)
}
export function deleteSignUp(id: number) {
  return db('sign_ups').where({ id }).del()
}
