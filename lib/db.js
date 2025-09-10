const path = require('path')
const fs = require('fs')
const Database = require('better-sqlite3')

const DB_PATH = path.join(process.cwd(), 'data', 'db.sqlite')

function ensureDb() {
  const dir = path.dirname(DB_PATH)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  const db = new Database(DB_PATH)

  db.prepare(`
    CREATE TABLE IF NOT EXISTS links (
      id TEXT PRIMARY KEY,
      url TEXT NOT NULL,
      created_at INTEGER NOT NULL
    )
  `).run()

  return db
}

let _db = null
module.exports = function getDb() {
  if (!_db) _db = ensureDb()
  return _db
}
