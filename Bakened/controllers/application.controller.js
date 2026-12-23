import Application from '../models/Application.js';
import Project from '../models/Project.js';
import { notify } from '../utils/notify.js';

export async function apply(req, res) {
  const p = await Project.findById(req.body.project);
  if (!p || (p.status !== 'approved' && p.status !== 'active')) {
    return res.status(400).json({ message: 'Project unavailable' });
  }
  if (p.members.some(x => String(x) === String(req.user._id))) {
    return res.status(400).json({ message: 'Already a member' });
  }
  try {
    const a = await Application.create({ project: p._id, student: req.user._id });
    await notify(
      req.app.get('io'),
      p.manager,
      'New volunteer application received',
      `${req.user.name} applied to ${p.title}`,
      'application'
    );
    res.status(201).json(a);
  } catch (e) {
    res.status(409).json({ message: 'Already applied' });
  }
}

export const mine = async (req, res) =>
  res.json(
    await Application.find({ student: req.user._id })
      .populate('project', 'title status location projectImage')
  );

export async function decide(req, res) {
  const a = await Application.findById(req.params.id).populate('project');
  if (!a) return res.status(404).json({ message: 'Application not found' });

  if (
    req.user.role === 'manager' &&
    String(a.project.manager) !== String(req.user._id)
  ) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  a.status = req.body.status;
  if (!['approved', 'rejected'].includes(a.status)) {
    return res.status(400).json({ success: false, message: 'Invalid status. Must be approved or rejected.' });
  }

  if (a.status === 'approved') {
    if (!a.project.members.map(String).includes(String(a.student))) {
      // Check required volunteers limit
      if (a.project.members.length >= (a.project.requiredVolunteers || 0)) {
        return res.status(400).json({ success: false, message: 'Project already has required number of volunteers' });
      }
      a.project.members.push(a.student);
    }
    a.project.status =
      a.project.status === 'approved' ? 'active' : a.project.status;
    await a.project.save();
  }
  await a.save();

  await notify(
    req.app.get('io'),
    a.student,
    a.status === 'approved' ? 'Application approved' : 'Application rejected',
    `Your application for ${a.project.title} was ${a.status}`,
    'application'
  );
  res.json(a);
}

export async function forProject(req, res) {
  const p = await Project.findById(req.params.projectId);
  if (!p) return res.status(404).json({ message: 'Project not found' });

  if (
    req.user.role === 'manager' &&
    String(p.manager) !== String(req.user._id)
  ) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  res.json(
    await Application.find({ project: req.params.projectId })
      .populate('student', 'name email skills city')
      .sort('-createdAt')
  );
}
