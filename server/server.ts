import express from 'express'
import * as Path from 'node:path'

import sessionRoutes from './routes/sessions'

const server = express()

server.use(express.json())

server.use('/api/v1/sessions', sessionRoutes)

if (process.env.NODE_ENV === 'production') {
  server.use(express.static(Path.resolve('public')))
  server.use('/assets', express.static(Path.resolve('./dist/assets')))
  server.get('*', (req, res) => {
    res.sendFile(Path.resolve('./dist/index.html'))
  })
}

export default server
