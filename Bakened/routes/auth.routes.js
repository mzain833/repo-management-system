import {Router} from 'express';
import {register, login, me, forgotPassword, resetPassword} from '../controllers/auth.controller.js';
import {protect} from '../middleware/auth.js';

const r = Router();
r.post('/register', register);
r.post('/login', login);
r.post('/forgot-password', forgotPassword);
r.post('/reset-password', resetPassword);
r.get('/me', protect, me);

export default r;
