import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export async function protect(req, res, next) {
  try {
    const h = req.headers.authorization;

    if (!h?.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Authentication required'
      });
    }

    const token = h.split(' ')[1];

    const d = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = await User.findById(d.id)
      .select('-password');

    if (!req.user) {
      return res.status(401).json({
        message: 'User not found'
      });
    }

    if (req.user.isSuspended) {
      return res.status(403).json({
        message: 'Account suspended'
      });
    }

    next();

  } catch (e) {
    return res.status(401).json({
      message: 'Invalid or expired token'
    });
  }
}

export const roles = (...allowed) => (req, res, next) =>
  allowed.includes(req.user.role)
    ? next()
    : res.status(403).json({
        message: 'Forbidden'
      });
