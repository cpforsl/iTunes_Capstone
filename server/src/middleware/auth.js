// Middleware that validates a Bearer JWT on incoming requests.
const jwt = require('jsonwebtoken');

module.exports = function auth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const [, token] = authHeader.split(' ');
  if (!token) return res.status(401).json({ error: 'Missing bearer token' });

  try {
    const secret = process.env.JWT_SECRET || 'dev-secret';
    const payload = jwt.verify(token, secret);
    // Minimal scope check; extend here if adding more routes/scopes.
    if (!payload || payload.scope !== 'search') {
      return res.status(403).json({ error: 'Insufficient scope' });
    }
    req.jwt = payload;
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};
