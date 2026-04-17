const prisma = require('../../utils/prisma.util');

// Normalization Helpers
const normalizeSleep = (hrs) => {
  if (hrs >= 8) return 100;
  if (hrs >= 7) return 75;
  if (hrs >= 6) return 50;
  return 20; // < 5 hrs
};

const normalizeMeetings = (count) => {
  if (count > 6) return 20;
  if (count >= 4) return 50; // 4-6
  if (count >= 1) return 80; // 1-3
  return 100; // 0
};

const normalizeBudget = (pct) => {
  if (pct > 100) return 0;
  if (pct >= 90) return 30;
  if (pct >= 70) return 60;
  if (pct >= 50) return 80; 
  return 100; // < 50%
};

const normalizeScreenTime = (mins) => {
  if (mins > 360) return 20; // > 6 hrs
  if (mins >= 240) return 50; // >= 4 hrs
  if (mins >= 120) return 80; // >= 2 hrs
  if (mins >= 60) return 90;
  return 100; // < 1 hr
};

/**
 * Computes the 4 LifeScore domains based on normalized rules.
 * @param {number} userId
 * @param {Date} targetDate
 * @returns {object} { physicalScore, mentalScore, productivityScore, financialScore }
 */
const calculateLifeScore = async (userId, targetDate) => {
  // Fetch all daily records concurrently
  const [snapshot, health, calendar, financial, device] = await Promise.all([
    prisma.dailySnapshot.findUnique({ where: { userId_snapshotDate: { userId, snapshotDate: targetDate } } }),
    prisma.healthData.findUnique({ where: { userId_dataDate: { userId, dataDate: targetDate } } }),
    prisma.calendarData.findUnique({ where: { userId_dataDate: { userId, dataDate: targetDate } } }),
    prisma.financialData.findUnique({ where: { userId_dataDate: { userId, dataDate: targetDate } } }),
    prisma.deviceData.findUnique({ where: { userId_dataDate: { userId, dataDate: targetDate } } }),
  ]);

  // Handle missing data with empty objects to prevent null reference errors
  const snap = snapshot || {};
  const hlth = health || {};
  const cal = calendar || {};
  const fin = financial || {};
  const dev = device || {};

  // --- Normalizations ---
  
  // Physical inputs
  const nSleep = normalizeSleep(hlth.sleepDurationHrs || 0);
  const nActivity = (hlth.exerciseMin || 0) >= 60 ? 100 : ((hlth.exerciseMin || 0) / 60) * 100;
  const nHeartRate = 100; // Placeholder until HR baseline logic is defined
  const nMedical = snap.medicalCondition === 'good' ? 100 : (snap.medicalCondition === 'okay' ? 50 : 0);

  // Mental inputs
  const nMood = (snap.moodScore || 0) * 10;
  const nStressInverted = (10 - (snap.stressLevel || 10)) * 10;
  const nSocial = (snap.socialTimeMin || 0) >= 60 ? 100 : ((snap.socialTimeMin || 0) / 60) * 100;
  const nInterpersonal = (snap.interpersonalQuality || 0) * 10;

  // Productivity inputs
  const nWorkOutput = snap.workOutputPct || 0;
  const nMeetingLoad = normalizeMeetings(cal.meetingCount || 0);
  const nFreeBlocks = (cal.freeBlocksMin || 0) >= 120 ? 100 : ((cal.freeBlocksMin || 0) / 120) * 100;
  const nScreenTime = normalizeScreenTime(dev.screenTimeMin || 999); // default high to penalize missing data

  // Financial inputs
  let budgetUsage = 100; // default to bad score if no budget info
  if (fin.budgetUsagePct !== undefined && fin.budgetUsagePct !== null) {
    budgetUsage = fin.budgetUsagePct;
  } else if (fin.budgetLimit && fin.dailySpend) {
    budgetUsage = (fin.dailySpend / fin.budgetLimit) * 100;
  }
  const nBudgetUsageInverted = normalizeBudget(budgetUsage);
  const nSpendVariance = 50; // Placeholder for spendVariance
  const nCategoryHealth = 50; // Placeholder for categoryHealth

  // --- Compute Weights ---

  // physical = sleep*0.35 + activity*0.25 + heartRate*0.20 + medical*0.20
  const physicalScore = (nSleep * 0.35) + (nActivity * 0.25) + (nHeartRate * 0.20) + (nMedical * 0.20);
  
  // mental = mood*0.30 + (inverted stress)*0.30 + social*0.20 + interpersonal*0.20
  const mentalScore = (nMood * 0.30) + (nStressInverted * 0.30) + (nSocial * 0.20) + (nInterpersonal * 0.20);
  
  // productivity = workOutput*0.40 + meetingLoad*0.25 + freeBlocks*0.20 + screenTime*0.15
  const productivityScore = (nWorkOutput * 0.40) + (nMeetingLoad * 0.25) + (nFreeBlocks * 0.20) + (nScreenTime * 0.15);
  
  // financial = (inverted budgetUsage)*0.50 + spendVariance*0.30 + categoryHealth*0.20
  const financialScore = (nBudgetUsageInverted * 0.50) + (nSpendVariance * 0.30) + (nCategoryHealth * 0.20);

  return {
    physicalScore,
    mentalScore,
    productivityScore,
    financialScore
  };
};

module.exports = {
  calculateLifeScore
};
