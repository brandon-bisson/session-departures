import { useQuery } from '@tanstack/react-query'
import { getSessions } from '../apis/sessions.ts'

export function useSessions() {
	return useQuery({ queryKey: ['sessions'], queryFn: getSessions })
}
