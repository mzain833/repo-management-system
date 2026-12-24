import {Router} from 'express';
import {register, login, me, forgotPassword, resetPassword} from '../controllers/auth.controller.js';
import {protect} from '../middleware/auth.js';
import {authLimiter} from '../middleware/rateLimit.js';

const r = Router();
r.post('/register', authLimiter, register);
r.post('/login', authLimiter, login);
r.post('/forgot-password', authLimiter, forgotPassword);
r.post('/reset-password', authLimiter, resetPassword);
r.get('/me', protect, me);

export default r;
