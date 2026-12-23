import Project from '../models/Project.js';
import User from '../models/User.js';
import Task from '../models/Task.js';
import Application from '../models/Application.js';
import Review from '../models/Review.js';

// Platform-wide impact report (admin only)
export async function platformReport(req, res) {
  const [
    totalUsers, totalStudents, totalManagers, totalAdmins,
    totalProjects, activeProjects, completedProjects, pendingProjects,
    totalApplications, approvedApplications, rejectedApplications,
    totalTasks, completedTasks,
    totalReviews,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: 'student' }),
    User.countDocuments({ role: 'manager' }),
    User.countDocuments({ role: 'admin' }),
    Project.countDocuments(),
    Project.countDocuments({ status: 'active' }),
    Project.countDocuments({ status: 'completed' }),
    Project.countDocuments({ status: 'pending' }),
    Application.countDocuments(),
    Application.countDocuments({ status: 'approved' }),
    Application.countDocuments({ status: 'rejected' }),
    Task.countDocuments(),
    Task.countDocuments({ status: 'COMPLETED' }),
    Review.countDocuments(),
  ]);

  const avgRating = totalReviews > 0
    ? (await Review.aggregate([{ $group: { _id: null, avg: { $avg: '$rating' } } }]))[0].avg
    : 0;

  const topStudents = await User.find({ role: 'student', isSuspended: false })
    .select('name points profilePicture')
    .sort('-points')
    .limit(10);

  res.json({
    users: { total: totalUsers, students: totalStudents, managers: totalManagers, admins: totalAdmins },
    projects: { total: totalProjects, active: activeProjects, completed: completedProjects, pending: pendingProjects },
    applications: { total: totalApplications, approved: approvedApplications, rejected: rejectedApplications },
    tasks: { total: totalTasks, completed: completedTasks },
    reviews: { total: totalReviews, averageRating: Math.round(avgRating * 100) / 100 },
    topStudents,
  });
}

// Project-specific impact report (manager/admin)
export async function projectReport(req, res) {
  const p = await Project.findById(req.params.id).populate('manager', 'name email');
  if (!p) return res.status(404).json({ message: 'Project not found' });

  if (req.user.role === 'manager' && String(p.manager) !== String(req.user._id)) {
    return res.status(403).json({ message: 'Not your project' });
  }

  const [tasks, applications, reviews, members] = await Promise.all([
    Task.find({ project: p._id }),
    Application.find({ project: p._id }).populate('student', 'name email points'),
    Review.find({ project: p._id }).populate('user', 'name profilePicture'),
    User.find({ _id: { $in: p.members } }).select('name points profilePicture role'),
  ]);

  const completedTasks = tasks.filter(t => t.status === 'COMPLETED').length;
  const progress = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0;
  const avgRating = reviews.length
    ? Math.round((reviews.reduce((a, b) => a + b.rating, 0) / reviews.length) * 100) / 100
    : 0;
  const totalPointsEarned = members.reduce((sum, m) => sum + (m.points || 0), 0);

  res.json({
    project: {
      id: p._id,
      title: p.title,
      status: p.status,
      category: p.category,
      location: p.location,
      startDate: p.startDate,
      endDate: p.endDate,
      manager: p.manager,
      requiredVolunteers: p.requiredVolunteers,
      currentMembers: p.members.length,
      progress,
      impactScore: p.impactScore || 0,
    },
    tasks: { total: tasks.length, completed: completedTasks, pending: tasks.filter(t => t.status === 'TODO').length, inProgress: tasks.filter(t => t.status === 'IN_PROGRESS').length },
    applications: { total: applications.length, approved: applications.filter(a => a.status === 'approved').length, rejected: applications.filter(a => a.status === 'rejected').length, pending: applications.filter(a => a.status === 'pending').length },
    reviews: { total: reviews.length, averageRating, reviews },
    members,
    totalPointsEarned,
  });
}
