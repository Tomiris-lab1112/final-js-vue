import express from 'express'
import compression from 'compression'
import jwt from 'jsonwebtoken'
import { scryptSync, randomBytes, timingSafeEqual } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { events, people, quiz } from './seed.js'
import { epochs } from '../src/assets/epochs.js'

const file = (path) => fileURLToPath(new URL(path, import.meta.url))
const DB = file('./db.json')
const SECRET = process.env.JWT_SECRET || 'qaz-history-dev-secret'
const BEFORE = process.argv.includes('--before')
const PORT = process.env.PORT || (BEFORE ? 3002 : 3001)
const DIST = file(BEFORE ? '../dist-before' : '../dist')

function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  return `${salt}:${scryptSync(password, salt, 32).toString('hex')}`
}
function checkPassword(password, stored) {
  const [salt, hash] = stored.split(':')
  return timingSafeEqual(Buffer.from(hash, 'hex'), scryptSync(password, salt, 32))
}

function createDb() {
  const user = (id, name, login, password, role) =>
    ({ id, name, login, password: hashPassword(password), role, favorites: [], results: [] })
  return {
    events,
    users: [
      user(1, 'Administrator', 'admin', 'admin123', 'admin'),
      user(2, 'Student', 'student', 'student123', 'user'),
    ],
  }
}
const db = existsSync(DB) ? JSON.parse(readFileSync(DB, 'utf8')) : createDb()
const save = () => writeFileSync(DB, JSON.stringify(db, null, 2))
save()

function auth(req, res, next) {
  const token = (req.headers.authorization || '').replace('Bearer ', '')
  try {
    const { sub } = jwt.verify(token, SECRET)
    req.user = db.users.find((u) => u.id === Number(sub))
    if (!req.user) throw new Error('no user')
    next()
  } catch {
    res.status(401).json({ message: 'Please log in' })
  }
}
function admin(req, res, next) {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Administrator rights required' })
  next()
}

const nextId = (list) => Math.max(0, ...list.map((x) => x.id)) + 1
const publicUser = ({ id, name, login, role }) => ({ id, name, login, role })
const session = (user) => ({
  token: jwt.sign({ role: user.role }, SECRET, { subject: String(user.id), expiresIn: '8h' }),
  user: publicUser(user),
})
function readEvent(body) {
  const event = {
    title: String(body.title || '').trim(),
    epoch: String(body.epoch || ''),
    year: Number(body.year),
    date: String(body.date || '').trim(),
    place: String(body.place || '').trim(),
    summary: String(body.summary || '').trim(),
    text: String(body.text || '').trim(),
  }
  const knownEpoch = epochs.some((el) => el.key === event.epoch)
  return event.title && knownEpoch && event.date && Number.isFinite(event.year) ? event : null
}

const app = express()
if (!BEFORE) app.use(compression())
app.use(express.json())
const api = express.Router()

api.post('/login', (req, res) => {
  const user = db.users.find((u) => u.login === req.body.login)
  if (!user || !checkPassword(String(req.body.password || ''), user.password)) {
    return res.status(400).json({ message: 'Wrong username or password' })
  }
  res.json(session(user))
})
api.post('/register', (req, res) => {
  const name = String(req.body.name || '').trim()
  const login = String(req.body.login || '').trim()
  const password = String(req.body.password || '')
  if (!name || login.length < 3 || password.length < 6) return res.status(400).json({ message: 'Check the form fields' })
  if (db.users.some((u) => u.login === login)) return res.status(400).json({ message: 'This username is already taken' })
  const user = { id: nextId(db.users), name, login, password: hashPassword(password), role: 'user', favorites: [], results: [] }
  db.users.push(user)
  save()
  res.status(201).json(session(user))
})

api.get('/events', (req, res) => res.json(db.events))
api.get('/events/:id', (req, res) => {
  const event = db.events.find((e) => e.id === Number(req.params.id))
  event ? res.json(event) : res.status(404).json({ message: 'Event not found' })
})
api.get('/people', (req, res) => res.json(people))
api.get('/quiz', (req, res) => res.json(quiz))

api.get('/me', auth, (req, res) => res.json({ favorites: req.user.favorites, results: req.user.results }))
api.put('/me/favorites', auth, (req, res) => {
  const ids = Array.isArray(req.body.favorites) ? req.body.favorites.map(Number) : []
  req.user.favorites = ids.filter((id) => db.events.some((e) => e.id === id))
  save()
  res.json(req.user.favorites)
})
api.post('/me/results', auth, (req, res) => {
  const { score, total } = req.body
  if (total !== quiz.length || !Number.isInteger(score) || score < 0 || score > total) {
    return res.status(400).json({ message: 'Wrong quiz result' })
  }
  req.user.results.push({ score, total, at: new Date().toISOString() })
  save()
  res.status(201).json(req.user.results)
})

api.post('/events', auth, admin, (req, res) => {
  const data = readEvent(req.body)
  if (!data) return res.status(400).json({ message: 'Fill in the required fields' })
  const event = { id: nextId(db.events), ...data }
  db.events.push(event)
  save()
  res.status(201).json(event)
})
api.put('/events/:id', auth, admin, (req, res) => {
  const event = db.events.find((e) => e.id === Number(req.params.id))
  const data = readEvent(req.body)
  if (!event) return res.status(404).json({ message: 'Event not found' })
  if (!data) return res.status(400).json({ message: 'Fill in the required fields' })
  Object.assign(event, data)
  save()
  res.json(event)
})
api.delete('/events/:id', auth, admin, (req, res) => {
  const id = Number(req.params.id)
  db.events = db.events.filter((e) => e.id !== id)
  db.users.forEach((u) => (u.favorites = u.favorites.filter((f) => f !== id)))
  save()
  res.status(204).end()
})
api.use((req, res) => res.status(404).json({ message: 'Unknown address' }))
app.use('/api', api)

if (!BEFORE) app.use('/assets', express.static(`${DIST}/assets`, { maxAge: '1y', immutable: true }))
app.use(express.static(DIST))
app.get('*', (req, res) => {
  const page = `${DIST}/index.html`
  existsSync(page) ? res.sendFile(page) : res.status(404).send('Run npm run build first')
})

app.listen(PORT, () => console.log(`API and build: http://localhost:${PORT}`))
