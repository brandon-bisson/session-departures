# Session Departures

A study session planner styled like a train station departure board. Each session is a "departure" with a title, topic, time and platform, shown on a neon split-flap board.

Built in two days (12–13 Nov 2026) as a group project at [Dev Academy Aotearoa](https://devacademy.co.nz), with [Kathleen](https://github.com/mrsnuku54) and [Josh Davis](https://github.com/joshdavis1771).

## Screenshots

![Home page with the split-flap departure board](docs/screenshots/home.jpg)

![Creating a session, with a live preview](docs/screenshots/new-departure.jpg)

![A session page, styled as a boarding pass](docs/screenshots/boarding-pass.jpg)

## What it does

- **Departure board:** lists every upcoming session.
- **New departure:** schedule a session, with a live preview as you type.
- **Session page:** see one session's details.
- **Edit and delete** a session.
- People can **sign up** to a session, and you can see who's going.

## My part

I built the **back end**:

- The database: `sessions` and `signups` tables (migration) and seed data.
- The database functions for sessions and sign-ups.
- The Express API routes: get all sessions, create, update (`PATCH`) and delete a session, sign up to a session, and list a session's sign-ups.

Kathleen built the front end and connected it to my API, and Josh helped with the database.

## Built with

React · TypeScript · React Query · React Router · Tailwind CSS · Vite · Express · Knex · SQLite

## Run it locally

```bash
npm install
npm run knex migrate:latest
npm run knex seed:run
npm run dev
```

Open <http://localhost:5173>.

## Credit

Originally built in the Dev Academy cohort's GitHub as "TheBestTeam" ([Koanga-2026/TheBestTeam](https://github.com/Koanga-2026/TheBestTeam)). The full history is kept here so everyone's commits still show.
