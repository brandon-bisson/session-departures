import { Router } from 'express'
// import checkJwt, { JwtRequest } from '../auth0.ts'
// import { StatusCodes } from 'http-status-codes'

import * as db from '../db/fruits.ts'

const router = Router()

// GET route - get all current sessions
router.get('/', async (req, res) => {
  try {
    const sessions = await db.getSessions()
    res.json(sessions)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

// POST route - Create new session
router.post('/', async (req, res) => {
  try {
    const createdSession = await db.createSession(req.body)
    res.status(201).json(createdSession)
  } catch (err) {
    console.error(err)
    res.sendStatus(500)
  }
})

// PATCH route - Edit a session
router.patch('/:id', async (req, res) => {
  const id = req.params.id
  const data = req.body

  try {
    const updatedSession = await db.updateSessions(Number(id), data)
    res.status(200).json(updatedSession)
  } catch (err) {
    console.error(err)
    res.sendStatus(500)
  }
})

// DELETE route - Delete a session
router.delete('/:id', async (req, res) => {
  const { id } = req.params
  try {
    const deletedSession = await db.deleteSessions(Number(id))
    res.status(204).json(deletedSession)
  } catch (err) {
    console.error(err)
    res.sendStatus(500)
  }
})

// POST route - Sign up for a session (Sign up page)
router.post('/signup', async (req, res) => {
  try {
    const signup = await db.createSignup(req.body)
    res.status(200).json(signup)
  } catch (err) {
    console.error(err)
    res.sendStatus(500)
  }
})

// GET route - who's signed up to a session (Sign up page)
router.get('/:id/signups', async (req, res) => {
  try {
    const signups = await db.getSignUps(Number(req.params.id))
    res.json(signups)
  } catch (err) {
    console.error(err)
    res.sendStatus(500)
  }
})

// ------ EXAMPLE THAT INCLUDES AUTH -----
// router.post('/', checkJwt, async (req: JwtRequest, res, next) => {
//   if (!req.auth?.sub) {
//     res.sendStatus(StatusCodes.UNAUTHORIZED)
//     return
//   }

//   try {
//     const { owner, name } = req.body
//     const id = await db.addFruit({ owner, name })
//     res
//       .setHeader('Location', `${req.baseUrl}/${id}`)
//       .sendStatus(StatusCodes.CREATED)
//   } catch (err) {
//     next(err)
//   }
// })

export default router
