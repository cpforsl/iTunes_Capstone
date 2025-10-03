import React, { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import SearchBar from './components/SearchBar.jsx'
import ResultsGrid from './components/ResultsGrid.jsx'
import Favorites from './components/Favorites.jsx'

const MEDIA_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'movie', label: 'Movie' },
  { value: 'podcast', label: 'Podcast' },
  { value: 'music', label: 'Music' },
  { value: 'audiobook', label: 'Audiobook' },
  { value: 'shortFilm', label: 'Short Film' },
  { value: 'tvShow', label: 'TV Show' },
  { value: 'software', label: 'Software' },
  { value: 'ebook', label: 'eBook' },
]

export default function App() {
  const [token, setToken] = useState(null)
  const [term, setTerm] = useState('')
  const [media, setMedia] = useState('music')
  const [results, setResults] = useState([])
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const api = useMemo(() => {
    const instance = axios.create()
    instance.interceptors.request.use((config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    })
    return instance
  }, [token])

  useEffect(() => {
    // Acquire a short‑lived token from the server.
    axios.get('/api/token').then(({ data }) => setToken(data.token)).catch(() => {})
  }, [])

  async function onSearch(e) {
    e?.preventDefault()
    setError(null)
    if (!term.trim()) return
    setLoading(true)
    try {
      const { data } = await api.get('/api/search', { params: { term, media, limit: 24 } })
      setResults(data.results || [])
    } catch (err) {
      setError('Search failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function addFavorite(item) {
    if (!favorites.find(f => f.id === item.id)) {
      setFavorites([...favorites, item])
    }
  }

  function removeFavorite(id) {
    setFavorites(favorites.filter(f => f.id !== id))
  }

  return (
    <div className="container py-3">
      <nav className="navbar navbar-dark mb-3">
        <div className="container-fluid">
          <span className="navbar-brand d-flex align-items-center gap-2">
            <i className="bi bi-soundwave"></i>
            <strong>iMedia Finder</strong>
          </span>
        </div>
      </nav>

      <div className="search-hero p-3 p-md-4 mb-4">
        <SearchBar
          term={term}
          setTerm={setTerm}
          media={media}
          setMedia={setMedia}
          mediaOptions={MEDIA_OPTIONS}
          onSearch={onSearch}
          loading={loading}
        />
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-3">
        <div className="col-lg-8">
          <ResultsGrid
            results={results}
            onAddFavorite={addFavorite}
            loading={loading}
          />
        </div>
        <div className="col-lg-4">
          <Favorites items={favorites} onRemove={removeFavorite} />
        </div>
      </div>

      <footer className="mt-4 small text-center">
        <span>Data via iTunes Search API. This app does not store user data.</span>
      </footer>
    </div>
  )
}
