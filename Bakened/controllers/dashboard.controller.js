import Project from '../models/Project.js';
import Task from '../models/Task.js';
import Application from '../models/Application.js';
import User from '../models/User.js';

export async function student(req, res) {
  const [projects, tasks, completed, user] = await Promise.all([
    Project.countDocuments({ members: req.user._id }),
    Task.countDocuments({ assignedTo: req.user._id }),
    Task.countDocuments({ assignedTo: req.user._id, status: 'COMPLETED' }),
    User.findById(req.user._id).select('points'),
  ]);
  res.json({
    projectsJoined: projects,
    tasksAssigned: tasks,
    tasksCompleted: completed,
    pointsEarned: user?.points || 0,
  });
}

export async function manager(req, res) {
  const ps = await Project.find({ manager: req.user._id });
  const ids = ps.map(p => p._id);
  const [tasks, pending] = await Promise.all([
    Task.countDocuments({ project: { $in: ids } }),
    Application.countDocuments({ project: { $in: ids }, status: 'pending' }),
  ]);
  const volunteers = [...new Set(ps.flatMap(p => p.members.map(String)))];
  res.json({
    totalProjects: ps.length,
    activeProjects: ps.filter(p => p.status === 'active').length,
    totalVolunteers: volunteers.length,
    pendingApplications: pending,
    completedTasks: await Task.countDocuments({ project: { $in: ids }, status: 'COMPLETED' }),
    projects: ps,
  });
}

export async function admin(req, res) {
  const [users, projects, active, completed, volunteers, pending] = await Promise.all([
    User.countDocuments(),
    Project.countDocuments(),
    Project.countDocuments({ status: 'active' }),
    Project.countDocuments({ status: 'completed' }),
    User.countDocuments({ role: 'student' }),
    Project.countDocuments({ status: 'pending' }),
  ]);
  res.json({
    totalUsers: users,
    totalProjects: projects,
    activeProjects: active,
    completedProjects: completed,
    totalVolunteers: volunteers,
    pendingProjects: pending,
  });
}
