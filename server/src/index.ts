import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { DatabaseSync } from 'node:sqlite'

dotenv.config()

const app = express()
const PORT = 5000
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD

if (!ADMIN_PASSWORD) {
  console.error('ADMIN_PASSWORD is missing from .env file')
  process.exit(1)
}

// Middleware
app.use(cors())
app.use(express.json({ limit: '10kb' }))

// Database
const db = new DatabaseSync(path.join(__dirname, '..', 'nexora.db'))

db.exec(`
  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`)

const insertContact = db.prepare(
  'INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)'
)
const listContacts = db.prepare('SELECT * FROM contacts ORDER BY id DESC')
const deleteContact = db.prepare('DELETE FROM contacts WHERE id = ?')

// Validation helpers
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateContact(body: any): { error?: string; data?: { name: string; email: string; subject: string; message: string } } {
  const { name, email, subject, message } = body ?? {}

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof subject !== 'string' ||
    typeof message !== 'string'
  ) {
    return { error: 'All fields are required.' }
  }

  const data = {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
  }

  if (!data.name || !data.email || !data.subject || !data.message) {
    return { error: 'All fields are required.' }
  }
  if (data.name.length > 100) return { error: 'Name is too long (max 100 characters).' }
  if (data.email.length > 150) return { error: 'Email is too long (max 150 characters).' }
  if (!EMAIL_REGEX.test(data.email)) return { error: 'Please enter a valid email address.' }
  if (data.subject.length > 150) return { error: 'Subject is too long (max 150 characters).' }
  if (data.message.length < 10) return { error: 'Message is too short (min 10 characters).' }
  if (data.message.length > 2000) return { error: 'Message is too long (max 2000 characters).' }

  return { data }
}

// Admin protection: the password must be sent in the "x-admin-password" header
const requireAdmin: express.RequestHandler = (req, res, next) => {
  if (req.header('x-admin-password') !== ADMIN_PASSWORD) {
    res.status(401).json({ success: false, message: 'Unauthorized.' })
    return
  }
  next()
}

// Home Route
app.get('/', (req, res) => {
  res.send('NEXORA Backend is running!')
})

// Test API
app.get('/api/test', (req, res) => {
  res.json({ success: true, message: 'NEXORA API is working!' })
})

// Public: send a contact message
app.post('/api/contact', (req, res) => {
  const { error, data } = validateContact(req.body)

  if (error || !data) {
    return res.status(400).json({ success: false, message: error })
  }

  try {
    const result = insertContact.run(data.name, data.email, data.subject, data.message)
    return res.status(201).json({
      success: true,
      message: 'Your message has been received successfully.',
      id: Number(result.lastInsertRowid),
    })
  } catch (err) {
    console.error('Failed to save message:', err)
    return res.status(500).json({ success: false, message: 'Could not save your message.' })
  }
})

// Admin: list messages
app.get('/api/admin/messages', requireAdmin, (req, res) => {
  res.json({ success: true, messages: listContacts.all() })
})

// Admin: delete a message
app.delete('/api/admin/messages/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) {
    return res.status(400).json({ success: false, message: 'Invalid id.' })
  }
  deleteContact.run(id)
  return res.json({ success: true })
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})