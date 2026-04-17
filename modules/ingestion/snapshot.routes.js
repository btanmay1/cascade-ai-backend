const express = require('express');
const router = express.Router();
const prisma = require('../../utils/prisma.util');
const { formatResponse } = require('../../utils/response.util');
const authMiddleware = require('../../middleware/auth.middleware');

router.use(authMiddleware);

router.post('/', async (req, res, next) => {
  try {
    const { snapshotDate, moodScore, stressLevel, workOutputPct, interpersonalQuality, socialTimeMin, medicalCondition, symptoms, medicationTaken } = req.body;
    
    // Default to today if snapshotDate isn't provided
    const date = snapshotDate ? new Date(snapshotDate) : new Date();

    const snapshot = await prisma.dailySnapshot.upsert({
      where: { userId_snapshotDate: { userId: req.user.userId, snapshotDate: date } },
      update: { moodScore, stressLevel, workOutputPct, interpersonalQuality, socialTimeMin, medicalCondition, symptoms, medicationTaken },
      create: { userId: req.user.userId, snapshotDate: date, moodScore, stressLevel, workOutputPct, interpersonalQuality, socialTimeMin, medicalCondition, symptoms, medicationTaken }
    });

    res.json(formatResponse(true, snapshot));
  } catch (error) {
    next(error);
  }
});

router.get('/:date', async (req, res, next) => {
  try {
    const date = new Date(req.params.date);
    const snapshot = await prisma.dailySnapshot.findUnique({
      where: { userId_snapshotDate: { userId: req.user.userId, snapshotDate: date } }
    });

    res.json(formatResponse(true, snapshot));
  } catch (error) {
    next(error);
  }
});

module.exports = router;
