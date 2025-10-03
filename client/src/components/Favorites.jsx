import React from 'react'

export default function Favorites({ items, onRemove }) {
  return (
    <div className="card im-card h-100">
      <div className="card-body">
        <h5 className="card-title d-flex align-items-center gap-2">
          <i className="bi bi-heart-fill text-danger"></i> Favourites
        </h5>
        {!items.length && <p className="text-secondary">No favourites yet.</p>}
        <ul className="list-group list-group-flush">
          {items.map(item => (
            <li key={item.id} className="list-group-item d-flex align-items-center justify-content-between bg-transparent text-white">
              <div className="d-flex align-items-center gap-2">
                {item.image && <img src={item.image} alt="" width="36" height="36" style={{borderRadius: 6}} />}
                <div>
                  <div className="small">{item.title}</div>
                  <div className="text-secondary small">{item.subtitle}</div>
                </div>
              </div>
              <button className="btn btn-sm btn-outline-light" onClick={() => onRemove(item.id)} aria-label="Remove from favourites">
                <i className="bi bi-x-lg"></i>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
