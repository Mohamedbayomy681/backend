
const crypto = require('crypto');
const {
  createUser,
  findUserByEmail,
} = require('../models/userModel');

// Simple in-memory session store: token -> { userId, role }
const sessions = {};

// Helper: hash password with salt
function hashPassword(password, salt) {
  return crypto
    .createHash('sha256')
    .update(password + salt)
    .digest('hex');
}

// Helper: extract token from Authorization header or cookie
function getTokenFromRequest(req) {
  const authHeader = req.headers['authorization'];
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  const cookieHeader = req.headers['cookie'];
  if (!cookieHeader) return null;

  const cookies = cookieHeader.split(';').map(c => c.trim());
  const tokenCookie = cookies.find(c => c.startsWith('authToken='));

  if (!tokenCookie) return null;

  return decodeURIComponent(tokenCookie.split('=')[1]);
}

// POST /api/v1/auth/signup
function signup(req, res) {
  const { role, firstName, lastName, email, password } = req.body;

  if (!role || !firstName || !lastName || !email || !password) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  if (role !== 'coach' && role !== 'client') {
    return res.status(400).json({ message: 'Invalid role' });
  }

  // Check if email exists
  findUserByEmail(email, (err, existingUser) => {
    if (err) {
      console.error('Error checking user by email:', err);
      return res.status(500).json({ message: 'Server error' });
    }

    if (existingUser) {
      return res.status(409).json({ message: 'Email already exists' });
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const passwordHash = hashPassword(password, salt);

    createUser(
      {
        role,
        firstName,
        lastName,
        email,
        passwordHash,
        passwordSalt: salt,
      },
      (err2, userId) => {
        if (err2) {
          console.error('Error creating user:', err2);
          return res.status(500).json({ message: 'Server error' });
        }

        return res.status(201).json({
          message: 'Account created successfully',
          userId,
        });
      }
    );
  });
}

// POST /api/v1/auth/login
function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Missing email or password' });
  }

  findUserByEmail(email, (err, user) => {
    if (err) {
      console.error('Error finding user by email:', err);
      return res.status(500).json({ message: 'Server error' });
    }

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const hashedInput = hashPassword(password, user.PASSWORD_SALT);
    if (hashedInput !== user.PASSWORD_HASH) {
      return res.status(401).json({ message: 'Incorrect password' });
    }

    // Generate session token
    const token = crypto.randomBytes(32).toString('hex');
    sessions[token] = {
      userId: user.ID,
      role: user.ROLE,
    };

    // Set cookie with security flags:
    res.cookie('authToken', token, {
      httpOnly: true,
      secure: true,      // for HTTPS; adjust if needed during local dev
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    return res.status(200).json({
      message: 'Login successful',
      token,
      userId: user.ID,
      role: user.ROLE,
    });
  });
}

// POST /api/v1/auth/logout
function logout(req, res) {
  const token = getTokenFromRequest(req);

  if (!token || !sessions[token]) {
    return res.status(401).json({ message: 'User is not logged in' });
  }

  delete sessions[token];
  res.clearCookie('authToken');

  return res.status(200).json({
    message: 'Logout successful',
  });
}

//  must be logged in
function requireAuth(req, res, next) {
  const token = getTokenFromRequest(req);

  if (!token || !sessions[token]) {
    return res.status(401).json({ message: 'User is not logged in' });
  }

  req.user = sessions[token]; // { userId, role }
  next();
}

//  must be coach
function requireCoach(req, res, next) {
  if (!req.user || req.user.role !== 'coach') {
    return res.status(403).json({ message: 'Coach access only' });
  }
  next();
}

module.exports = {
  signup,
  login,
  logout,
  requireAuth,
  requireCoach,
};
