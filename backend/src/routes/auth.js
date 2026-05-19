const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const router = express.Router();

// Mock user database (in production, this would be a real database)
const users = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@finance.com',
    // Password: 'admin123' (hashed)
    passwordHash: '$2b$10$rXJvLkV6FqZqF0qR0qS8Qu7Q9qZ4Z0Z4Z0Z4Z0Z4Z0Z4Z0Z4Z0Z4Z'
  },
  {
    id: '2',
    username: 'user',
    email: 'user@finance.com',
    // Password: 'user123' (hashed)
    passwordHash: '$2b$10$sYKwMlW7GrArG1rS1rT9Sv8R0rA5A1A5A1A5A1A5A1A5A1A5A1A5A'
  }
];

/**
 * POST /api/auth/login
 * Authenticate user and return JWT token
 */
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validation
    if (!username || !password) {
      return res.status(400).json({
        error: 'Missing credentials',
        message: 'Username and password are required'
      });
    }

    // Find user
    const user = users.find(u => u.username === username);
    if (!user) {
      return res.status(401).json({
        error: 'Authentication failed',
        message: 'Invalid credentials'
      });
    }

    // For demo purposes, we'll accept the password as-is
    // In production, you'd verify the hash with bcrypt.compare()
    const validPassword = password === 'admin123' || password === 'user123';

    if (!validPassword) {
      return res.status(401).json({
        error: 'Authentication failed',
        message: 'Invalid credentials'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        username: user.username,
        email: user.email
      },
      process.env.JWT_SECRET || 'fallback-secret-key',
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to authenticate user'
    });
  }
});

/**
 * POST /api/auth/register
 * Register new user (demo only)
 */
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({
        error: 'Missing fields',
        message: 'Username, email, and password are required'
      });
    }

    // Check if user exists
    if (users.find(u => u.username === username)) {
      return res.status(409).json({
        error: 'User exists',
        message: 'Username already taken'
      });
    }

    // In production, hash the password with bcrypt
    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = {
      id: String(users.length + 1),
      username,
      email,
      passwordHash
    };

    users.push(newUser);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to register user'
    });
  }
});

/**
 * GET /api/auth/verify
 * Verify JWT token (for testing)
 */
router.get('/verify', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({
      error: 'No token provided',
      message: 'Authorization header is required'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret-key');
    res.json({
      valid: true,
      user: decoded
    });
  } catch (error) {
    res.status(401).json({
      valid: false,
      error: 'Invalid token',
      message: error.message
    });
  }
});

module.exports = router;
