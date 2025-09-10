const getDb = require('../lib/db')

export async function getServerSideProps({ params }) {
  const { id } = params
  const db = getDb()
  const row = db.prepare('SELECT url FROM links WHERE id = ?').get(id)
  if (!row) {
    return {
      notFound: true
    }
  }

  return {
    redirect: {
      destination: row.url,
      permanent: false
    }
  }
}

export default function RedirectPage() {
  return null
}
