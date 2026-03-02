import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const TOKEN_EXPIRY = '2h';

// In-memory fallback
let users = [];

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Missing username or password' });
    }

    let existing;
    if (global.dbConnected) {
      existing = await User.findOne({ username });
    } else {
      existing = users.find(u => u.username === username);
    }

    if (existing) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    let user;
    if (global.dbConnected) {
      user = new User({ username, passwordHash: hash });
      await user.save();
    } else {
      user = { id: users.length + 1, username, passwordHash: hash };
      users.push(user);
    }

    res.status(201).json({ id: user._id || user.id, username: user.username });
  } catch (err) {
    res.status(500).json({ message: 'Error registering user' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Missing username or password' });
    }

    let user;
    if (global.dbConnected) {
      user = await User.findOne({ username });
    } else {
      user = users.find(u => u.username === username);
    }

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id || user.id, username: user.username }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
    res.status(200).json({ token });
  } catch (err) {
    res.status(500).json({ message: 'Error during login' });
  }
});

export default router;
