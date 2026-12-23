import ProjectUpdate from '../models/ProjectUpdate.js';
import Project from '../models/Project.js';
import { notify } from '../utils/notify.js';

// List updates for a project
export const list = async (req, res) => {
  const { projectId } = req.params;
  const updates = await ProjectUpdate.find({ project: projectId })
    .populate('createdBy', 'name profilePicture')
    .sort('-createdAt');
  res.json(updates);
};

// Create a project update (manager or admin only)
export async function create(req, res) {
  const { projectId } = req.params;
  const { title, content } = req.body;

  const p = await Project.findById(projectId);
  if (!p) return res.status(404).json({ message: 'Project not found' });

  if (req.user.role === 'manager' && String(p.manager) !== String(req.user._id)) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  if (req.user.role === 'student') {
    return res.status(403).json({ message: 'Only managers can add project updates' });
  }

  const update = await ProjectUpdate.create({ project: projectId, title, content, createdBy: req.user._id });

  // Notify all project members and manager
  const ids = [...p.members, String(p.manager)].filter(x => String(x) !== String(req.user._id));
  for (const id of ids) {
    await notify(req.app.get('io'), id, 'New Project Update', `${req.user.name} added an update: ${title}`, 'update', `/projects/${projectId}`);
  }

  res.status(201).json(await update.populate('createdBy', 'name profilePicture'));
};

// Update a project update
export async function update(req, res) {
  const u = await ProjectUpdate.findById(req.params.id);
  if (!u) return res.status(404).json({ message: 'Update not found' });

  const p = await Project.findById(u.project);
  if (req.user.role === 'manager' && String(p.manager) !== String(req.user._id)) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  if (String(u.createdBy) !== String(req.user._id) && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not your update' });
  }

  u.title = req.body.title ?? u.title;
  u.content = req.body.content ?? u.content;
  await u.save();
  res.json(await u.populate('createdBy', 'name profilePicture'));
}

// Delete a project update
export const remove = async (req, res) => {
  const u = await ProjectUpdate.findById(req.params.id);
  if (!u) return res.status(404).json({ message: 'Update not found' });

  const p = await Project.findById(u.project);
  if (
    (req.user.role === 'manager' && String(p.manager) !== String(req.user._id)) ||
    (String(u.createdBy) !== String(req.user._id) && req.user.role !== 'admin')
  ) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  await u.deleteOne();
  res.json({ message: 'Update deleted' });
};
