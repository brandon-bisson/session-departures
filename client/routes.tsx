import { createRoutesFromElements, Route } from 'react-router'
import Home from './components/Home.tsx'

export default createRoutesFromElements(<Route index element={<Home />} />)
