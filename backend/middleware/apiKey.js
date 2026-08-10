// middleware/apiKey.js

// In real projects, load this from process.env or a DB.
// For now, keep a single key in .env: API_KEY=your-secret-key
function apiKeyMiddleware(req, res, next) {
  const validApiKey = process.env.API_KEY;
  const apiKey = req.header('x-api-key');

  if (!apiKey) {
    return res.status(401).json({ error: 'Missing x-api-key header' });
  }

  if (!validApiKey || apiKey !== validApiKey) {
    return res.status(401).json({ error: 'Invalid API key' });
  }

  next();
}

module.exports = apiKeyMiddleware;
