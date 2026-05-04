const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../utils/prisma');
const admin = require('../utils/firebaseAdmin');
const { sendVerificationEmail, sendPasswordResetEmail } = require('../services/emailService');
const asyncHandler = require('../utils/asyncHandler');

const register = asyncHandler(async (req, res) => {
  const { email, password, name, role } = req.body;

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    const error = new Error('User already exists');
    error.statusCode = 400;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  console.log(`[AUTH] Registering user: ${email}`);
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
      role: role || 'CONSUMER',
      isVerified: true // Automatically verify
    }
  });

  const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

  res.status(201).json({ 
    message: 'Registration successful',
    user: { id: user.id, email: user.email, name: user.name, role: user.role, isVerified: true },
    token
  });
});

const verifyEmail = asyncHandler(async (req, res) => {
  res.status(410).json({ message: 'Email verification is no longer required.' });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    const error = new Error('Invalid credentials');
    error.statusCode = 400;
    throw error;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    const error = new Error('Invalid credentials');
    error.statusCode = 400;
    throw error;
  }

  // Removed isVerified check

  const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

  res.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role, isVerified: true }, token });
});

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  
  if (!user) {
    return res.json({ message: 'If an account exists with that email, a reset link has been sent.' });
  }

  const resetToken = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour

  await prisma.user.update({
    where: { id: user.id },
    data: { resetToken, resetTokenExpiry }
  });

  await sendPasswordResetEmail(email, resetToken);
  console.log(`[MOCK EMAIL] Password reset token for ${email}: ${resetToken}`);

  res.json({ message: 'If an account exists with that email, a reset link has been sent.' });
});

const resetPassword = asyncHandler(async (req, res) => {
  const { token, newPassword } = req.body;
  
  const user = await prisma.user.findFirst({
    where: { 
      resetToken: token,
      resetTokenExpiry: { gt: new Date() }
    }
  });

  if (!user) {
    const error = new Error('Invalid or expired reset token');
    error.statusCode = 400;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  await prisma.user.update({
    where: { id: user.id },
    data: { 
      password: hashedPassword,
      resetToken: null,
      resetTokenExpiry: null
    }
  });

  res.json({ message: 'Password reset successful' });
});

// syncProfile helper
const syncProfile = asyncHandler(async (req, res) => {
  const { idToken, role, name } = req.body;
  
  const decodedToken = await admin.auth().verifyIdToken(idToken);
  const { uid, email } = decodedToken;

  let user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    user = await prisma.user.create({
      data: {
        email,
        name: name || decodedToken.name || 'User',
        role: role || 'CONSUMER',
        isVerified: true, // Social logins are pre-verified
        password: 'FIREBASE_AUTH'
      }
    });
  } else if (role && user.role !== role) {
    user = await prisma.user.update({
      where: { email },
      data: { role }
    });
  }

  res.json({ 
    user: { 
      id: user.id, 
      email: user.email, 
      name: user.name, 
      role: user.role,
      isVerified: user.isVerified
    } 
  });
});

module.exports = {
  register,
  login,
  verifyEmail,
  forgotPassword,
  resetPassword,
  syncProfile
};
