import Project from '../models/Project.js';
import Task from '../models/Task.js';
import Application from '../models/Application.js';
import Review from '../models/Review.js';

// CREATE PROJECT
export async function create(req, res) {
  const body = { ...req.body };
  // Accept either projectImage or legacy image from frontend
  if (body.image && !body.projectImage) {
    body.projectImage = body.image;
  }
  delete body.image;

  // Date validation: endDate must be after startDate
  if (body.startDate && body.endDate && new Date(body.endDate) <= new Date(body.startDate)) {
    return res.status(400).json({ message: 'endDate must be after startDate' });
  }

  const p = await Project.create({
    ...body,
    manager: req.user._id,
    status: 'pending'
  });

  res.status(201).json(p);
}

// GET ALL PROJECTS (with pagination + filters)
export async function list(req, res)  {
  const {
    search,
    category,
    location,
    status,
    skill,
    sort = 'newest',
    mine,
    page = 1,
    limit = 10,
  } = req.query;

  let q = {};

  if (search) {
    // Escape regex special chars to prevent ReDoS
    const safeSearch = String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    q.$or = [
      { title: new RegExp(safeSearch, 'i') },
      { description: new RegExp(safeSearch, 'i') }
    ];
  }

  if (category) q.category = category;

  if (location) {
    q.location = new RegExp(String(location), 'i');
  }

  if (status) q.status = status;

  if (skill) q.skillsRequired = skill;

  // Manager portfolio: only own projects when mine=true (requires Authorization)
  if (mine === 'true' || mine === '1') {
    const h = req.headers.authorization;
    if (h?.startsWith('Bearer ')) {
      try {
        const jwt = (await import('jsonwebtoken')).default;
        const User = (await import('../models/User.js')).default;
        const d = jwt.verify(h.split(' ')[1], process.env.JWT_SECRET);
        const user = await User.findById(d.id);
        if (user && !user.isSuspended) {
          if (user.role === 'manager') {
            q.manager = user._id;
          }
          // admin can still pass mine with optional manager filter later; for now no restriction
        }
      } catch {
        // ignore invalid token for public list behaviour
      }
    }
  }

  let s;
  if (sort === 'oldest') {
    s = { createdAt: 1 };
  } else if (sort === 'volunteers') {
    s = { requiredVolunteers: -1 };
  } else if (sort === 'deadline') {
    s = { endDate: 1 };
  } else {
    s = { createdAt: -1 };
  }

  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 50);
  const skip = (pageNum - 1) * limitNum;

  const [projects, total] = await Promise.all([
    Project.find(q)
      .populate('manager', 'name email')
      .populate('members', 'name email')
      .sort(s)
      .skip(skip)
      .limit(limitNum),
    Project.countDocuments(q),
  ]);

  res.json({
    projects,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      pages: Math.ceil(total / limitNum),
    },
  });
}

// GET SINGLE PROJECT
export async function getOne(req, res) {
  const p = await Project.findById(req.params.id)
    .populate('manager', 'name email')
    .populate('members', 'name email');

  if (!p) {
    return res.status(404).json({
      message: 'Project not found'
    });
  }

  res.json(p);
}

// UPDATE PROJECT
export async function update(req, res) {
  const p = await Project.findById(req.params.id);

  if (!p) {
    return res.status(404).json({
      message: 'Not found'
    });
  }

  if (
    req.user.role === 'manager' &&
    String(p.manager) !== String(req.user._id)
  ) {
    return res.status(403).json({
      message: 'Not your project'
    });
  }

  const body = { ...req.body };
  if (body.image && !body.projectImage) {
    body.projectImage = body.image;
  }
  delete body.image;

  // Date validation
  const startDate = body.startDate || p.startDate;
  const endDate = body.endDate || p.endDate;
  if (startDate && endDate && new Date(endDate) <= new Date(startDate)) {
    return res.status(400).json({ message: 'endDate must be after startDate' });
  }

  // Managers cannot self-approve or change manager
  if (req.user.role === 'manager') {
    delete body.status;
    delete body.manager;
  }

  Object.assign(p, body);

  await p.save();

  res.json(p);
}

// DELETE PROJECT
export async function remove(req, res) {
  const p = await Project.findById(req.params.id);

  if (!p) {
    return res.status(404).json({
      message: 'Not found'
    });
  }

  if (
    req.user.role === 'manager' &&
    String(p.manager) !== String(req.user._id)
  ) {
    return res.status(403).json({
      message: 'Not your project'
    });
  }

  await p.deleteOne();

  res.json({
    message: 'Project removed'
  });
}

// ADMIN APPROVE PROJECT
export async function approve(req, res) {
  const p = await Project.findById(req.params.id);

  if (!p) {
    return res.status(404).json({
      message: 'Project not found'
    });
  }

  p.status = 'approved';

  await p.save();

  res.json({
    success: true,
    message: 'Project approved successfully',
    project: p
  });
}

// ADMIN REJECT PROJECT
export async function reject(req, res) {
  const p = await Project.findById(req.params.id);

  if (!p) {
    return res.status(404).json({
      message: 'Project not found'
    });
  }

  p.status = 'rejected';

  await p.save();

  res.json({
    success: true,
    message: 'Project rejected successfully',
    project: p
  });
}

// REMOVE MEMBER FROM PROJECT (manager/admin only)
export async function removeMember(req, res) {
  const p = await Project.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Project not found' });

  if (req.user.role === 'manager' && String(p.manager) !== String(req.user._id)) {
    return res.status(403).json({ message: 'Not your project' });
  }

  const memberId = req.params.memberId;
  if (String(memberId) === String(p.manager)) {
    return res.status(400).json({ message: 'Cannot remove project manager' });
  }

  p.members = p.members.filter(m => String(m) !== String(memberId));
  await p.save();

  res.json({ message: 'Member removed', members: p.members });
}

// PROJECT ANALYTICS (read-only — does NOT mutate the project document)
export async function analytics(req, res) {
  const p = await Project.findById(req.params.id);

  if (!p) {
    return res.status(404).json({
      message: 'Not found'
    });
  }

  // Manager may only view own project analytics
  if (
    req.user.role === 'manager' &&
    String(p.manager) !== String(req.user._id)
  ) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const [tasks, apps, reviews] = await Promise.all([
    Task.find({ project: p._id }),
    Application.countDocuments({ project: p._id }),
    Review.find({ project: p._id })
  ]);

  const completed = tasks.filter(t => t.status === 'COMPLETED').length;

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const impactScore =
    (p.members?.length || 0) *
    completed *
    (progress || 0);

  const averageRating = reviews.length
    ? reviews.reduce((a, b) => a + b.rating, 0) / reviews.length
    : 0;

  res.json({
    project: p,
    progress,
    impactScore,
    totalTasks: tasks.length,
    completedTasks: completed,
    applications: apps,
    averageRating,
  });
}
