import { Link, useParams } from 'react-router'

export default function SessionDetail() {
  const { id } = useParams()
  return (
    <main className="min-h-screen bg-[#060a1a] p-12 text-[#eaf0ff]">
      <h2 className="mb-6 text-4xl font-bold">Sign up for session {id}</h2>
      <Link to="/" className="text-[#7cc4ff] underline">← Back to home</Link>
    </main>
  )
}
