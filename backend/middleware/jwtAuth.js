const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'default_secret_key_change_in_production';

module.exports = function(req, res, next) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) {
    const token = auth.slice(7);
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      req.user = { 
        id: payload.sub, 
        role: payload.role || 'user'
      };
    } catch (err) {
      console.error('JWT verification error:', err.message);
      return res.status(401).json({ error: 'invalid token' });
    }
  }
  // if no token, leave req.user undefined for anonymous flows
  next();
};
