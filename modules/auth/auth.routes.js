const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const prisma = require('../../utils/prisma.util');
const { formatResponse } = require('../../utils/response.util');

// Helper to hash password
const hashPassword = (password) => {
  return crypto.createHash('sha256').update(password).digest('hex');
};

router.post('/register', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json(formatResponse(false, null, { message: 'Email and password required' }));
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json(formatResponse(false, null, { message: 'Email already exists' }));
    }

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash: hashPassword(password),
      }
    });

    const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json(formatResponse(true, { token, user: { id: user.id, email: user.email } }));
  } catch (error) {
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json(formatResponse(false, null, { message: 'Email and password required' }));
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || user.passwordHash !== hashPassword(password)) {
      return res.status(401).json(formatResponse(false, null, { message: 'Invalid credentials' }));
    }

    const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json(formatResponse(true, { token, user: { id: user.id, email: user.email } }));
  } catch (error) {
    next(error);
  }
});

module.exports = router;
