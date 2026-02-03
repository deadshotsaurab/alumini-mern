import jwt from 'jsonwebtoken';

/**
 * Authentication middleware
 * Verifies JWT token from cookies and attaches user info to req.user
 */
export const authenticate = (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required. Please log in to continue.'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach decoded info (id, role) to request
    next();
  } catch (err) {
    console.error("JWT verification failed:", err);
    return res.status(403).json({
      success: false,
      message: 'Invalid or expired token. Please log in again.'
    });
  }
};
