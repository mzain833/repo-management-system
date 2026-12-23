import Task from '../models/Task.js';
import Project from '../models/Project.js';
import User from '../models/User.js';
import { notify } from '../utils/notify.js';

const POINTS_PER_TASK = 10;

export async function create(req, res) {
  const p = await Project.findById(req.body.project);
  if (!p) return res.status(404).json({ message: 'Project not found' });

  if (req.user.role === 'manager' && String(p.manager) !== String(req.user._id)) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  if (!p.members.some(x => String(x) === String(req.body.assignedTo))) {
    return res.status(400).json({ message: 'User is not a project member' });
  }

  const t = await Task.create(req.body);
  await notify(req.app.get('io'), t.assignedTo, 'New task assigned', `You have been assigned: ${t.title}`, 'task');
  res.status(201).json(t);
}

export async function list(req, res) {
  const p = await Project.findById(req.params.projectId);
  if (!p) return res.status(404).json({ message: 'Project not found' });

  const isManager = String(p.manager) === String(req.user._id);
  const isMember = p.members.some(x => String(x) === String(req.user._id));
  const isAdmin = req.user.role === 'admin';

  if (!isAdmin && !isManager && !isMember) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const tasks = await Task.find({ project: req.params.projectId })
    .populate('assignedTo', 'name email')
    .sort({ deadline: 1 });

  res.json(tasks);
}

export async function update(req, res) {
  const t = await Task.findById(req.params.id);
  if (!t) return res.status(404).json({ message: 'Task not found' });

  const p = await Project.findById(t.project);
  if (!p) return res.status(404).json({ message: 'Project not found' });

  const isManager = String(p.manager) === String(req.user._id);
  const isAssignee = String(t.assignedTo) === String(req.user._id);
  const isAdmin = req.user.role === 'admin';

  if (req.user.role === 'student' && !isAssignee) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  if (req.user.role === 'manager' && !isManager && !isAdmin) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const wasCompleted = t.status === 'COMPLETED';
  Object.assign(t, req.body);

  if (t.status === 'COMPLETED' && !t.completedAt) {
    t.completedAt = new Date();
  }

  await t.save();

  // Award contribution points once when task first reaches COMPLETED
  if (t.status === 'COMPLETED' && !wasCompleted) {
    await User.findByIdAndUpdate(t.assignedTo, {
      $inc: { points: POINTS_PER_TASK }
    });
    await notify(
      req.app.get('io'),
      t.assignedTo,
      'Points Earned',
      `You earned ${POINTS_PER_TASK} points for completing: ${t.title}`,
      'points'
    );
    // Notify manager that a task was completed
    if (String(p.manager) !== String(t.assignedTo)) {
      const assigneeUser = await User.findById(t.assignedTo).select('name');
      const assigneeName = assigneeUser ? assigneeUser.name : 'A member';
      await notify(
        req.app.get('io'),
        p.manager,
        'Task Completed',
        `${assigneeName} completed: ${t.title}`,
        'task'
      );
    }
  }

  if (p) {
    const total = await Task.countDocuments({ project: p._id });
    const done = await Task.countDocuments({ project: p._id, status: 'COMPLETED' });
    p.progress = total ? Math.round((done / total) * 100) : 0;
    if (p.progress === 100) p.status = 'completed';
    await p.save();
  }

  res.json(t);
}

export const remove = async (req, res) => {
  const t = await Task.findById(req.params.id);
  if (!t) return res.status(404).json({ message: 'Task not found' });

  const p = await Project.findById(t.project);
  if (
    req.user.role === 'manager' &&
    p &&
    String(p.manager) !== String(req.user._id)
  ) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  // Only manager or admin can delete; students cannot delete tasks
  if (req.user.role === 'student') {
    return res.status(403).json({ message: 'Students cannot delete tasks' });
  }

  await t.deleteOne();
  res.json({ message: 'Task deleted' });
};
