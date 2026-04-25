 const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ── Helper ────────────────────────────────────────────────────────────────────
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const safeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  googleId: user.googleId || null,
});

// ── POST /api/auth/register ───────────────────────────────────────────────────
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: 'Please fill in all fields' });

    const existing = await User.findOne({ email });
    if (existing) {
      // If they previously signed up via Google, tell them to use Google
      if (existing.googleId && !existing.password) {
        return res.status(409).json({
          message: 'This email is linked to a Google account. Please sign in with Google.',
        });
      }
      return res.status(409).json({ message: 'Email already registered' });
    }

    const user = await User.create({ name, email, password });

    res.status(201).json({
      message: 'Account created successfully',
      user: safeUser(user),
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Register error:', error.message);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// ── POST /api/auth/login ──────────────────────────────────────────────────────
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: 'Please provide email and password' });

    const user = await User.findOne({ email }).select('+password');
    if (!user)
      return res.status(401).json({ message: 'Invalid email or password' });

    // Catch Google-only accounts trying to use password login
    if (user.googleId && !user.password) {
      return res.status(401).json({
        message: 'This account uses Google sign-in. Please click "Sign in with Google".',
      });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch)
      return res.status(401).json({ message: 'Invalid email or password' });

    res.status(200).json({
      message: 'Logged in successfully',
      user: safeUser(user),
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Server error during login' });
  }
};

// ── POST /api/auth/google ─────────────────────────────────────────────────────
// Receives the Google id_token from the frontend, verifies it,
// then finds-or-creates the user and returns our own JWT.
const googleAuth = async (req, res) => {
  try {
    const { credential } = req.body; // id_token from Google

    if (!credential)
      return res.status(400).json({ message: 'No Google credential provided' });

    // Verify token with Google
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { sub: googleId, email, name, picture } = payload;

    if (!email)
      return res.status(400).json({ message: 'Google account has no email' });

    // Find existing user by googleId OR email
    let user = await User.findOne({ $or: [{ googleId }, { email }] });

    if (user) {
      // Link googleId if they previously registered with email/password
      if (!user.googleId) {
        user.googleId = googleId;
        user.avatar = { ...user.avatar, picture: picture || null };
        await user.save();
      }
    } else {
      // New user — create account (no password needed)
      user = await User.create({
        name,
        email,
        googleId,
        avatar: { picture: picture || null },
      });
    }

    res.status(200).json({
      message: 'Google sign-in successful',
      user: safeUser(user),
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Google auth error:', error.message);
    res.status(401).json({ message: 'Google authentication failed. Please try again.' });
  }
};

// ── GET /api/auth/me ──────────────────────────────────────────────────────────
const getMe = async (req, res) => {
  res.status(200).json({
    user: {
      ...safeUser(req.user),
      createdAt: req.user.createdAt,
    },
  });
};

module.exports = { register, login, googleAuth, getMe };