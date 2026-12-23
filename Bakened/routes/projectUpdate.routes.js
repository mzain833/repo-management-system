import { Router } from 'express';
import { protect, roles } from '../middleware/auth.js';
import * as c from '../controllers/projectUpdate.controller.js';

const r = Router();

// List updates for a project (public)
r.get('/:projectId/updates', c.list);

// Create update (manager/admin only)
r.post('/:projectId/updates', protect, roles('manager', 'admin'), c.create);

// Update an update
r.put('/updates/:id', protect, c.update);

// Delete an update
r.delete('/updates/:id', protect, c.remove);

export default r;
