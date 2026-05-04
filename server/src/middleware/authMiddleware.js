const jwt = require('jsonwebtoken');
const admin = require('../utils/firebaseAdmin');
const prisma = require('../utils/prisma');

const authenticate = async (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    // 1. Try Local JWT Verification first (faster for local logins)
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      const user = await prisma.user.findUnique({ 
        where: { id: decoded.userId } 
      });

      if (!user) {
        return res.status(401).json({ message: 'User not found' });
      }

      if (!user.isVerified) {
        return res.status(403).json({ 
          message: 'Please verify your email address to access this feature.',
          unverified: true 
        });
      }

      req.user = {
        userId: user.id,
        role: user.role,
        email: user.email
      };
      return next();
    } catch (jwtErr) {
      // If verification fails, proceed to try Firebase
      if (jwtErr.name !== 'JsonWebTokenError' && jwtErr.name !== 'TokenExpiredError') {
         throw jwtErr; 
      }
    }

    // 2. Try Firebase ID Token Verification
    try {
      const decodedToken = await admin.auth().verifyIdToken(token);
      
      const user = await prisma.user.findUnique({ 
        where: { email: decodedToken.email } 
      });

      if (!user) {
        return res.status(401).json({ message: 'User profile not synchronized' });
      }

      if (!user.isVerified) {
        return res.status(403).json({ 
          message: 'Please verify your email address to access this feature.',
          unverified: true 
        });
      }

      req.user = {
        userId: user.id,
        email: user.email,
        role: user.role
      };
      return next();

    } catch (firebaseErr) {
      console.error('Firebase Auth check failed:', firebaseErr.message);
      return res.status(401).json({ message: 'Token is not valid' });
    }
  } catch (err) {
    console.error('Auth check failed:', err);
    res.status(500).json({ message: 'Internal server error during authentication' });
  }
};

const authorize = (roles = []) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};

module.exports = { authenticate, authorize };
