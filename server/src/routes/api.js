const express = require('express');
const { searchItunes } = require('../controllers/itunes');
const auth = require('../middleware/auth');

const router = express.Router();

// Secured search endpoint; expects query params: term, media (optional), limit (optional)
router.get('/search', auth, async (req, res) => {
  const term = (req.query.term || '').toString().trim();
  const media = (req.query.media || 'all').toString().trim();
  const limit = parseInt(req.query.limit || '24', 10);

  if (!term) return res.status(400).json({ error: 'Query param "term" is required' });

  try {
    const data = await searchItunes({ term, media, limit });
    res.json({ results: data });
  } catch (err) {
    console.error('Search error:', err.message);
    res.status(502).json({ error: 'Upstream API error' });
  }
});

module.exports = router;
