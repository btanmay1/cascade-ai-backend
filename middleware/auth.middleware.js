const jwt = require('jsonwebtoken');
const { formatResponse } = require('../utils/response.util');

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json(formatResponse(false, null, { message: 'Unauthorized: Missing or invalid token' }));
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    req.user = decoded; // Attach user info to request
    next();
  } catch (error) {
    return res.status(401).json(formatResponse(false, null, { message: 'Unauthorized: Token verification failed' }));
  }
};

module.exports = authMiddleware;
