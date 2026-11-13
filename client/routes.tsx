import { createRoutesFromElements, Route } from 'react-router'
import Layout from './components/Layout.tsx'
import Home from './components/Home.tsx'
import CreateSession from './components/CreateSession.tsx'
import SessionDetail from './components/SessionDetail.tsx'
import EditSession from './components/EditSession.tsx'

export default createRoutesFromElements(
  <Route path="/" element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="sessions/new" element={<CreateSession />} />
    <Route path="sessions/:id" element={<SessionDetail />} />
    <Route path="sessions/:id/edit" element={<EditSession />} />
  </Route>,
)
