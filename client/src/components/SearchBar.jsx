import React from 'react'

export default function SearchBar({ term, setTerm, media, setMedia, mediaOptions, onSearch, loading }) {
  return (
    <form className="row g-2 align-items-center" onSubmit={onSearch}>
      <div className="col-md-6">
        <input
          className="form-control form-control-lg im-pill"
          type="text"
          placeholder="Search artists, albums, tracks, podcasts..."
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          aria-label="Search term"
        />
      </div>
      <div className="col-md-3">
        <select className="form-select form-select-lg im-pill" value={media} onChange={(e) => setMedia(e.target.value)} aria-label="Media type">
          {mediaOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
      <div className="col-md-3 d-grid">
        <button className="btn btn-lg btn-primary im-badge" type="submit" disabled={loading}>
          {loading ? 'Searching…' : 'Search'}
        </button>
      </div>
    </form>
  )
}
