import React from 'react'

const pretty = (kind) => {
  if (!kind) return 'Item'
  return kind
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/^./, s => s.toUpperCase())
    .trim()
}

export default function MediaBadge({ kind }) {
  return (
    <span className="badge rounded-pill im-badge" title={kind || 'item'}>{pretty(kind)}</span>
  )
}
