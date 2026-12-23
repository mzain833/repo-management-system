import { Router } from 'express';
import { protect, roles } from '../middleware/auth.js';
import * as c from '../controllers/report.controller.js';

const r = Router();

// Platform-wide impact report (admin only)
r.get('/impact', protect, roles('admin'), c.platformReport);

// Project-specific impact report (manager/admin)
r.get('/project/:id', protect, c.projectReport);

export default r;
