// Usa import, non require
import { nanoid } from 'nanoid'
import getDb from '../../lib/db.js'

function isValidUrl(value) {
  try {
    const u = new URL(value)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch (e) {
    return false
  }
}

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { url } = req.body || {}
  if (!url || typeof url !== 'string' || !isValidUrl(url)) {
    return res.status(400).json({ error: 'Invalid URL' })
  }

  const db = getDb()

  let id
  let tries = 0
  do {
    id = nanoid(7)
    const row = db.prepare('SELECT id FROM links WHERE id = ?').get(id)
    if (!row) break
    tries++
  } while (tries < 5)

  const created_at = Date.now()
  try {
    db.prepare('INSERT INTO links (id, url, created_at) VALUES (?, ?, ?)').run(id, url, created_at)
  } catch (e) {
    return res.status(500).json({ error: 'Database error' })
  }

  const host = process.env.NEXT_PUBLIC_HOST || req.headers.host
  const protocol = req.headers['x-forwarded-proto'] || (req.connection && req.connection.encrypted ? 'https' : 'http')
  const shortUrl = `${protocol}://${host}/${id}`

  return res.status(201).json({ id, shortUrl })
}
