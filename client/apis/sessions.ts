import request from 'superagent'
import { Session } from '../../models/session.ts'

const rootUrl = '/api/v1'

export async function getSessions(): Promise<Session[]> {
  const res = await request.get(`${rootUrl}/sessions`)
  return res.body
}
