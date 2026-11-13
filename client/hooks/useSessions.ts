import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  getSessions,
  addSession,
  updateSession,
  deleteSession,
  addSignup,
  NewSession,
} from '../apis/sessions.ts'

// READ: all sessions
export function useSessions() {
  return useQuery({ queryKey: ['sessions'], queryFn: getSessions })
}

// CREATE: a new session
export function useAddSession() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (session: NewSession) => addSession(session),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['sessions'] }),
  })
}

// UPDATE: an existing session (id + new details wrapped in one object)
export function useUpdateSession() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, session }: { id: number; session: NewSession }) =>
      updateSession(id, session),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['sessions'] }),
  })
}

// DELETE: a session
export function useDeleteSession() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => deleteSession(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['sessions'] }),
  })
}

// CREATE (signup): add a name to a session (session id + name wrapped in one object)
export function useAddSignup() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ sessionId, name }: { sessionId: number; name: string }) =>
      addSignup(sessionId, name),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['sessions'] }),
  })
}
