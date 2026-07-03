const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access denied. No authentication token provided.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'moodpilot_super_secret_jwt_token_key_13579');
    req.user = decoded; // Contains id and email
    next();
  } catch (err) {
    console.error(`[Auth Middleware] JWT Verification Error: ${err.message}`);
    return res.status(403).json({ error: 'Invalid or expired authentication token.' });
  }
};

module.exports = authMiddleware;
