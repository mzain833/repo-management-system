import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import User from '../models/User.js';
import { signToken } from '../utils/token.js';

export async function register(req, res) {
  const { name, email, password, phone, city, skills, profilePicture, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email and password are required' });
  }

  // Robust password policy enforcement (Min 8 chars, at least one uppercase, lowercase, number, and special character)
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (!passwordRegex.test(password)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.' 
    });
  }

  if (await User.findOne({ email })) {
    return res.status(409).json({ success: false, message: 'Email already registered' });
  }

  // Public registration: student or manager only. Admin must be seeded.
  const safeRole = role === 'manager' ? 'manager' : 'student';

  const u = await User.create({
    name,
    email,
    password: await bcrypt.hash(password, 12),
    phone,
    city,
    skills,
    profilePicture,
    role: safeRole
  });

  const safe = u.toObject();
  delete safe.password;

  res.status(201).json({ user: safe, token: signToken(u._id) });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const u = await User.findOne({ email }).select('+password');

  if (!u || !(await bcrypt.compare(password, u.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  if (u.isSuspended) {
    return res.status(403).json({ message: 'Account suspended' });
  }

  u.password = undefined;
  res.json({ user: u, token: signToken(u._id) });
}

export const me = (req, res) => res.json({ user: req.user });

export async function forgotPassword(req, res) {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ success: false, message: 'Email is required' });
  }

  const user = await User.findOne({ email });
  if (!user) {
    // Return success even if user not found to prevent email enumeration
    return res.json({ success: true, message: 'If that email address is registered, a password reset link has been sent.' });
  }

  // Generate reset token
  const resetToken = crypto.randomBytes(32).toString('hex');
  user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  user.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hour
  await user.save();

  // In production, send email with resetToken. For hackathon/development convenience, we can return or log it.
  console.log(`Password reset token for ${email}: ${resetToken}`);

  res.json({ 
    success: true, 
    message: 'Password reset token generated successfully',
    // Including resetToken in response for easy testing without SMTP setup
    resetToken 
  });
}

export async function resetPassword(req, res) {
  const { token, newPassword } = req.body;
  if (!token || !newPassword) {
    return res.status(400).json({ success: false, message: 'Token and new password are required' });
  }

  // Password policy check
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (!passwordRegex.test(newPassword)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.' 
    });
  }

  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() }
  }).select('+password');

  if (!user) {
    return res.status(400).json({ success: false, message: 'Invalid or expired password reset token' });
  }

  user.password = await bcrypt.hash(newPassword, 12);
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.json({ success: true, message: 'Password has been reset successfully. You can now login with your new password.' });
}
