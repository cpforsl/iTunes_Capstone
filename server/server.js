/* Core Express server responsible for serving the client build (in production)
   and exposing secured API endpoints that proxy the iTunes Search API. */

require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const apiRoutes = require('./src/routes/api');

const app = express();

// Basic body parsing for JSON.
app.use(express.json());

// CORS: enabled only for dev to allow Vite dev server origin.
if (process.env.NODE_ENV !== 'production') {
  app.use(cors({ origin: true }));
}

// Issue a short-lived JWT for client use. No user identity is involved.
app.get('/api/token', (_req, res) => {
  const secret = process.env.JWT_SECRET || 'dev-secret';
  const token = jwt.sign({ scope: 'search' }, secret, { expiresIn: '1h' });
  res.json({ token });
});

// API routes (secured via JWT middleware).
app.use('/api', apiRoutes);

// Serve the client build in production, if present.
const distPath = path.join(__dirname, '../client/dist');
app.use(express.static(distPath));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) next();
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app; // exported for tests
