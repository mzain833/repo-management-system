import User from '../models/User.js';
import bcrypt from 'bcryptjs';

export async function profile(req, res) {
  const u = await User.findById(req.user._id).select('+password');
  if (!u) return res.status(404).json({ message: 'User not found' });

  Object.assign(u, {
    name: req.body.name ?? u.name,
    phone: req.body.phone ?? u.phone,
    city: req.body.city ?? u.city,
    skills: req.body.skills ?? u.skills,
    profilePicture: req.body.profilePicture ?? u.profilePicture
  });

  if (req.body.password) {
    if (String(req.body.password).length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    u.password = await bcrypt.hash(req.body.password, 12);
  }

  await u.save();
  const safe = u.toObject();
  delete safe.password;
  res.json(safe);
}

export const leaderboard = async (req, res) =>
  res.json(
    await User.find({ role: { $ne: 'admin' }, isSuspended: false })
      .select('name points profilePicture role')
      .sort('-points')
      .limit(50)
  );
