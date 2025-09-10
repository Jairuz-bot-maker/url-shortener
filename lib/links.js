const getDb = require('./db')

function getAllLinks() {
  const db = getDb()
  const rows = db.prepare('SELECT * FROM links').all()
  return rows.map(link => ({
    ...link,
    createdAtFormatted: new Date(link.created_at).toLocaleString('it-IT')
  }))
}

module.exports = { getAllLinks }
