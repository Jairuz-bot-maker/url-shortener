# URL Shortener — Next.js + SQLite

Progetto minimo per creare un servizio di short URL usando Next.js e SQLite.

I file principali:
- `lib/db.js` - helper per aprire/inizializzare SQLite (better-sqlite3)
- `pages/index.js` - homepage con form per accorciare URL
- `pages/api/shorten.js` - API che crea lo short link
- `pages/[id].js` - route dinamica che reindirizza all'URL lungo

Istruzioni:
1. Estrarre l'archivio.
2. `npm install`
3. `npm run dev`
4. Aprire `http://localhost:3000`

Nota: per deploy su piattaforme serverless considera un DB esterno; SQLite va bene in sviluppo locale o server con filesystem persistente.
"# url-shortener" 
