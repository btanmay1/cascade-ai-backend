const express = require('express');
const router = express.Router();
const prisma = require('../../utils/prisma.util');
const { formatResponse } = require('../../utils/response.util');
const authMiddleware = require('../../middleware/auth.middleware');

router.use(authMiddleware);

router.post('/health', async (req, res, next) => {
  try {
    const dataDate = new Date(); 
    const mockData = {
      sleepDurationHrs: 6.5,
      sleepQualityScore: 80,
      steps: 8500,
      exerciseMin: 45,
      avgHeartRate: 72,
      hrv: 45,
      source: 'MockAppleHealth'
    };

    const health = await prisma.healthData.upsert({
      where: { userId_dataDate: { userId: req.user.userId, dataDate } },
      update: mockData,
      create: { userId: req.user.userId, dataDate, ...mockData }
    });

    res.json(formatResponse(true, health));
  } catch (error) {
    next(error);
  }
});

router.post('/calendar', async (req, res, next) => {
  try {
    const dataDate = new Date();
    const mockData = { meetingCount: 4, meetingDurationMin: 180, freeBlocksMin: 120 };

    const calendar = await prisma.calendarData.upsert({
      where: { userId_dataDate: { userId: req.user.userId, dataDate } },
      update: mockData,
      create: { userId: req.user.userId, dataDate, ...mockData }
    });

    res.json(formatResponse(true, calendar));
  } catch (error) {
    next(error);
  }
});

router.post('/finance', async (req, res, next) => {
  try {
    const dataDate = new Date();
    const mockData = { dailySpend: 150, budgetLimit: 100, topCategory: 'Dining', budgetUsagePct: 150 };

    const finance = await prisma.financialData.upsert({
      where: { userId_dataDate: { userId: req.user.userId, dataDate } },
      update: mockData,
      create: { userId: req.user.userId, dataDate, ...mockData }
    });

    res.json(formatResponse(true, finance));
  } catch (error) {
    next(error);
  }
});

router.post('/device', async (req, res, next) => {
  try {
    const dataDate = new Date();
    const mockData = { screenTimeMin: 240, appBreakdown: { social: 100, productivity: 140 } };

    const device = await prisma.deviceData.upsert({
      where: { userId_dataDate: { userId: req.user.userId, dataDate } },
      update: mockData,
      create: { userId: req.user.userId, dataDate, ...mockData }
    });

    res.json(formatResponse(true, device));
  } catch (error) {
    next(error);
  }
});

module.exports = router;
