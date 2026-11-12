import { useParams } from 'react-router'

export default function EditSession() {
	const { id } = useParams()
	return <h2>Edit session {id}</h2>
}
