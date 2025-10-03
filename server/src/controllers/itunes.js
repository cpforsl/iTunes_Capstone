const axios = require('axios');

// Normalizes assorted iTunes entities into a consistent shape for the UI.
function normalizeItem(item) {
  const artwork = item.artworkUrl100 || item.artworkUrl60 || '';
  const image = artwork.replace(/(\d{2,4})x\1bb/, '600x600bb'); // upscale when possible

  const title = item.collectionName || item.trackName || item.trackCensoredName || item.collectionCensoredName || item.artistName || 'Untitled';
  const subtitle = item.artistName || item.sellerName || item.kind || item.wrapperType || '';
  const viewUrl = item.trackViewUrl || item.collectionViewUrl || item.artistViewUrl || item.previewUrl || '';
  const releaseDate = item.releaseDate || item.currentVersionReleaseDate || null;

  return {
    id: `${item.wrapperType || 'item'}-${item.collectionId || item.trackId || item.artistId || Math.random().toString(36).slice(2)}`,
    kind: item.kind || item.wrapperType || 'item',
    title,
    subtitle,
    image,
    viewUrl,
    previewUrl: item.previewUrl || null,
    releaseDate
  };
}

async function searchItunes({ term, media = 'all', limit = 24 }) {
  const base = process.env.ITUNES_BASE || 'https://itunes.apple.com';
  const url = `${base}/search`;

  const params = {
    term,
    media,
    limit
  };

  const { data } = await axios.get(url, { params, timeout: 10000 });
  const items = Array.isArray(data.results) ? data.results.map(normalizeItem) : [];
  return items;
}

module.exports = { searchItunes };
