const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../server');
const axios = require('axios');

jest.mock('axios');

describe('API', () => {
  const secret = process.env.JWT_SECRET || 'dev-secret';
  const token = jwt.sign({ scope: 'search' }, secret, { expiresIn: '5m' });

  test('GET /api/token issues a token', async () => {
    const res = await request(app).get('/api/token');
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  test('GET /api/search requires token', async () => {
    const res = await request(app).get('/api/search?term=abba');
    expect(res.status).toBe(401);
  });

  test('GET /api/search returns normalized items', async () => {
    axios.get.mockResolvedValueOnce({
      data: {
        results: [
          {
            wrapperType: 'track',
            kind: 'song',
            trackId: 1,
            artistName: 'ABBA',
            collectionName: 'Gold',
            trackName: 'Dancing Queen',
            artworkUrl100: 'https://is5-ssl.mzstatic.com/image/thumb/Music114/v4/100x100bb.jpg',
            releaseDate: '1976-08-16T07:00:00Z',
            previewUrl: 'https://audio-preview'
          }
        ]
      }
    });

    const res = await request(app)
      .get('/api/search?term=abba&media=music&limit=1')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.results)).toBe(true);
    expect(res.body.results[0]).toHaveProperty('title');
    expect(res.body.results[0]).toHaveProperty('image');
  });
});
