const User = require('../models/User');

async function authMiddleware(req, res, next) {
  const authHeader = req.header('authorization') || '';
  const token = authHeader.replace(/^Bearer\s+/i, '');

  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString('utf8'));
    if (!decoded || !decoded.sub) return res.status(401).json({ error: 'Unauthorized' });

    const user = await User.findById(decoded.sub).lean();
    if (!user || user.status !== 'active') return res.status(401).json({ error: 'Unauthorized' });

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
}

module.exports = authMiddleware;
