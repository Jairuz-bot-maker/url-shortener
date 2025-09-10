import { useState, useEffect } from 'react'
import Head from 'next/head'

export default function Home() {
  const [url, setUrl] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? '#121212' : '#f9f9f9'
    document.body.style.color = darkMode ? '#eee' : '#222'
    document.body.style.margin = 0
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease'
  }, [darkMode])

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setResult(null)
    setLoading(true)

    try {
      const res = await fetch('/api/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Errore')
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
    <Head>
        <title>URL Shortener</title>
        <link rel="icon" href="/favicon.ico" />
    </Head>
    <main
      style={{
        maxWidth: 720,
        margin: '40px auto',
        fontFamily: 'system-ui, sans-serif',
        backgroundColor: darkMode ? '#1e1e1e' : '#fff',
        padding: 24,
        borderRadius: 8,
        boxShadow: darkMode
          ? '0 4px 12px rgba(0,0,0,0.9)'
          : '0 4px 12px rgba(0,0,0,0.1)',
        transition: 'background-color 0.3s ease, box-shadow 0.3s ease'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>URL Shortener</h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            cursor: 'pointer',
            background: 'none',
            border: '2px solid',
            borderColor: darkMode ? '#eee' : '#222',
            borderRadius: 4,
            padding: '6px 12px',
            color: darkMode ? '#eee' : '#222',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            transition: 'all 0.3s ease'
          }}
          aria-label="Toggle dark/light mode"
        >
          {darkMode ? (
            <>
              <span>🌞</span> Light Mode
            </>
          ) : (
            <>
              <span>🌙</span> Dark Mode
            </>
          )}
        </button>

      </div>

      <form onSubmit={handleSubmit} style={{ marginTop: 24 }}>
        <input
          placeholder="Incolla qui l'URL lungo"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{
            width: '96%',
            padding: 12,
            fontSize: 16,
            borderRadius: 4,
            border: `1.5px solid ${darkMode ? '#555' : '#ccc'}`,
            backgroundColor: darkMode ? '#333' : '#fff',
            color: darkMode ? '#eee' : '#222',
            outline: 'none',
            transition: 'border-color 0.3s ease'
          }}
          required
          type="url"
        />
        <div style={{ marginTop: 12 }}>
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '10px 20px',
              fontSize: 16,
              borderRadius: 4,
              border: 'none',
              cursor: loading ? 'default' : 'pointer',
              backgroundColor: darkMode ? '#4caf50' : '#0070f3',
              color: '#fff',
              fontWeight: 'bold',
              transition: 'background-color 0.3s ease'
            }}
          >
            {loading ? 'Creo...' : 'Accorcia URL'}
          </button>
        </div>
      </form>

      {error && (
        <p style={{ color: '#f44336', marginTop: 16, fontWeight: 'bold' }}>{error}</p>
      )}

      {result && (
        <div
          style={{
            marginTop: 24,
            padding: 12,
            backgroundColor: darkMode ? '#2a2a2a' : '#f0f0f0',
            borderRadius: 4
          }}
        >
          <p style={{ margin: 0 }}>Link corto:</p>
          <a
            href={result.shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: darkMode ? '#4caf50' : '#0070f3', wordBreak: 'break-all' }}
          >
            {result.shortUrl}
          </a>
        </div>
      )}

      <hr style={{ marginTop: 32, borderColor: darkMode ? '#444' : '#ddd' }} />
      <p style={{ color: darkMode ? '#aaa' : '#666', fontSize: 14 }}>
        Prova incollando un URL come https://example.com/un-link-molto-lungo
      </p>
    </main>
    </>
  )
}
