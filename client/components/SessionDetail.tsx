import { useParams } from 'react-router'

export default function SessionDetail() {
	const { id } = useParams()
	return <h2>Sign up for session {id}</h2>
}
