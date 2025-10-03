import React from 'react'
import MediaBadge from './MediaBadge.jsx'

export default function ResultsGrid({ results, onAddFavorite, loading }) {
  if (loading) {
    return <div className="text-center py-5">Loading results…</div>
  }
  if (!results.length) {
    return <div className="text-center text-secondary py-5">Try a search to see results.</div>
  }
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
      {results.map(item => (
        <div className="col" key={item.id}>
          <div className="card im-card h-100">
            {item.image && <img src={item.image} className="card-img-top" alt={item.title} />}
            <div className="card-body d-flex flex-column">
              <div className="d-flex justify-content-between align-items-start mb-1">
                <h6 className="card-title mb-0">{item.title}</h6>
                <MediaBadge kind={item.kind} />
              </div>
              <p className="card-text text-secondary mb-2">{item.subtitle}</p>
              {item.releaseDate && <span className="small text-secondary mb-2">Released {new Date(item.releaseDate).toLocaleDateString()}</span>}
              <div className="mt-auto d-flex gap-2">
                {item.previewUrl && (
                  <a className="btn btn-sm btn-outline-light flex-fill" href={item.previewUrl} target="_blank" rel="noreferrer">
                    <i className="bi bi-play-circle"></i> Preview
                  </a>
                )}
                {item.viewUrl && (
                  <a className="btn btn-sm btn-outline-light flex-fill" href={item.viewUrl} target="_blank" rel="noreferrer">
                    <i className="bi bi-box-arrow-up-right"></i> View
                  </a>
                )}
                <button className="btn btn-sm btn-primary im-badge" onClick={() => onAddFavorite(item)}>
                  <i className="bi bi-heart"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
