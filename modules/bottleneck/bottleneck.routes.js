const express = require('express');
const router = express.Router();
const prisma = require('../../utils/prisma.util');
const { formatResponse } = require('../../utils/response.util');
const authMiddleware = require('../../middleware/auth.middleware');

router.use(authMiddleware);

router.get('/today', async (req, res, next) => {
  try {
    const targetDate = new Date();
    const lifeScore = await prisma.lifeScore.findUnique({
      where: { userId_scoreDate: { userId: req.user.userId, scoreDate: targetDate } },
      select: { bottlenecks: true }
    });

    res.json(formatResponse(true, lifeScore?.bottlenecks || []));
  } catch (error) {
    next(error);
  }
});

module.exports = router;
