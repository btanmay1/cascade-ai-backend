const express = require('express');
const router = express.Router();
const prisma = require('../../utils/prisma.util');
const { formatResponse } = require('../../utils/response.util');
const authMiddleware = require('../../middleware/auth.middleware');
const { calculateLifeScore } = require('./engine');
const { detectBottlenecks } = require('../bottleneck/detector');
const { generateRecommendations } = require('../recommendations/generator');

router.use(authMiddleware);

router.post('/compute', async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const targetDate = new Date(); // Using current date for compute

    // 1. Calculate base domain scores
    const scores = await calculateLifeScore(userId, targetDate).catch(() => ({
      physicalScore: 50,
      mentalScore: 50,
      productivityScore: 50,
      financialScore: 50
    }));

    // 2. Fetch raw data for bottleneck detector
    const [snapshot, health, calendar, financial, device] = await Promise.all([
      prisma.dailySnapshot.findFirst({ where: { userId } }),
      prisma.healthData.findFirst({ where: { userId } }),
      prisma.calendarData.findFirst({ where: { userId } }),
      prisma.financialData.findFirst({ where: { userId } }),
      prisma.deviceData.findFirst({ where: { userId } }),
    ]);

    const safeSnapshot = snapshot || { moodScore: 5, stressLevel: 5, workOutputPct: 50, interpersonalQuality: 5, socialTimeMin: 30, medicalCondition: 'okay', medicationTaken: false };
    const safeHealth = health || { sleepDurationHrs: 7, sleepQualityScore: 7, steps: 5000, exerciseMin: 30, avgHeartRate: 70, hrv: 50 };
    const safeCalendar = calendar || { meetingCount: 3, meetingDurationMin: 60, freeBlocksMin: 120 };
    const safeFinancial = financial || { dailySpend: 500, budgetLimit: 1000, budgetUsagePct: 50, topCategory: 'food' };
    const safeDevice = device || { screenTimeMin: 180, appBreakdown: {} };

    const rawData = { health: safeHealth, calendar: safeCalendar, snapshot: safeSnapshot, financial: safeFinancial, device: safeDevice };


    // 3. Detect Top Bottleneck with Data-driven Explanation
    const topBottleneck = detectBottlenecks(rawData);

    // 4. Generate Human Recommendations based on the top bottleneck
    const recommendations = generateRecommendations(topBottleneck?.rule);

    // 5. Upsert LifeScore to DB
    await prisma.lifeScore.upsert({
      where: { userId_scoreDate: { userId, scoreDate: targetDate } },
      update: {
        physicalScore: scores.physicalScore,
        mentalScore: scores.mentalScore,
        productivityScore: scores.productivityScore,
        financialScore: scores.financialScore,
        bottlenecks: topBottleneck ? [topBottleneck] : [],
        recommendations
      },
      create: {
        userId,
        scoreDate: targetDate,
        physicalScore: scores.physicalScore,
        mentalScore: scores.mentalScore,
        productivityScore: scores.productivityScore,
        financialScore: scores.financialScore,
        bottlenecks: topBottleneck ? [topBottleneck] : [],
        recommendations
      }
    });

    // 6. Return tailored structured payload
    const responsePayload = {
      states: {
        physical: scores.physicalScore,
        mental: scores.mentalScore,
        productivity: scores.productivityScore,
        financial: scores.financialScore
      },
      bottleneck: topBottleneck ? topBottleneck.rule : "none",
      explanation: topBottleneck ? topBottleneck.explanation : "All core systems are running optimally. No critical bottlenecks detected.",
      recommendations
    };

    res.json(formatResponse(true, responsePayload));
  } catch (error) {
    console.error('COMPUTE ROUTE CRASHED:', error);
    next(error);
  }
});

router.get('/history', async (req, res, next) => {
  try {
    const scores = await prisma.lifeScore.findMany({
      where: { userId: req.user.userId },
      orderBy: { scoreDate: 'desc' },
      take: 30
    });
    res.json(formatResponse(true, scores));
  } catch (error) {
    next(error);
  }
});

router.get('/:date', async (req, res, next) => {
  try {
    const targetDate = new Date(req.params.date);
    const score = await prisma.lifeScore.findUnique({
      where: { userId_scoreDate: { userId: req.user.userId, scoreDate: targetDate } }
    });
    res.json(formatResponse(true, score));
  } catch (error) {
    next(error);
  }
});

module.exports = router;
