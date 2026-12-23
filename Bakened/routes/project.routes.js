import { Router } from 'express';
import { protect, roles } from '../middleware/auth.js';
import * as c from '../controllers/project.controller.js';
import * as rv from '../controllers/review.controller.js';

const r = Router();

// Public project routes
r.get('/', c.list);
r.get('/:id', c.getOne);

// Analytics
r.get('/:id/analytics', protect, c.analytics);

// Reviews
r.get('/:projectId/reviews', rv.list);
r.post('/:projectId/reviews', protect, rv.create);

// Create project
r.post('/', protect, roles('manager', 'admin'), c.create);

// Update project
r.put('/:id', protect, roles('manager', 'admin'), c.update);

// Admin approval / rejection
r.patch('/:id/approve', protect, roles('admin'), c.approve);
r.patch('/:id/reject', protect, roles('admin'), c.reject);

// Delete project
r.delete('/:id', protect, roles('manager', 'admin'), c.remove);

// Remove member from project
r.delete('/:id/members/:memberId', protect, roles('manager', 'admin'), c.removeMember);

export default r;