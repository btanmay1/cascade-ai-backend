/**
 * Detects bottlenecks based on raw daily records
 * @param {object} data Contains { health, calendar, snapshot, financial, device }
 * @returns {object|null} Top bottleneck object with rule and contextual explanation
 */
const detectBottlenecks = (data) => {
  const { health = {}, calendar = {}, snapshot = {}, financial = {}, device = {} } = data;
  const bottlenecks = [];

  if (health.sleepDurationHrs !== undefined && health.sleepDurationHrs < 6) {
    bottlenecks.push({ 
      rule: 'sleep_deficit', 
      weight: 2,
      explanation: `You only got ${health.sleepDurationHrs} hours of sleep last night, directly crashing your cognitive endurance and focus capacity for today's tasks.`
    });
  }

  if (calendar.meetingCount > 5 && calendar.freeBlocksMin < 60) {
    bottlenecks.push({ 
      rule: 'meeting_overload', 
      weight: 2,
      explanation: `You have ${calendar.meetingCount} meetings leaving less than ${calendar.freeBlocksMin} minutes of focus time, severely fragmenting your workflow and increasing context-switching fatigue.`
    });
  }

  const budgetUsage = financial.budgetUsagePct !== undefined && financial.budgetUsagePct !== null
    ? financial.budgetUsagePct 
    : (financial.budgetLimit && financial.budgetLimit > 0 ? (financial.dailySpend / financial.budgetLimit) * 100 : 0);

  if (budgetUsage > 90) {
    bottlenecks.push({ 
      rule: 'budget_breach', 
      weight: 1,
      explanation: `You've rapidly burned through ${budgetUsage.toFixed(0)}% of your daily limit, causing background anxiety about your finances that subtly drains your mental energy.`
    });
  }

  if (device.screenTimeMin > 360) {
    const hrs = (device.screenTimeMin / 60).toFixed(1);
    bottlenecks.push({ 
      rule: 'screen_overuse', 
      weight: 1,
      explanation: `You stared at screens for ${hrs} hours yesterday, heavily fatiguing your optical nerves and locking your nervous system in a hyper-stimulated state.`
    });
  }

  if (snapshot.stressLevel > 7 && snapshot.socialTimeMin < 30) {
    bottlenecks.push({ 
      rule: 'social_isolation_stress', 
      weight: 2,
      explanation: `Your stress spiked to ${snapshot.stressLevel}/10 while you spent only ${snapshot.socialTimeMin} minutes connecting with others, denying you a crucial physiological release valve.`
    });
  }

  if (health.hrv !== undefined && health.hrv !== null && health.hrv < 40) {
    bottlenecks.push({ 
      rule: 'recovery_deficit', 
      weight: 1,
      explanation: `Your HRV dipped to ${health.hrv}, indicating your autonomic nervous system is physically stuck in a fight-or-flight sympathetic state.`
    });
  }

  // Sort by weight descending
  bottlenecks.sort((a, b) => b.weight - a.weight);

  const top = bottlenecks[0];
  if (!top) return null;

  return {
    rule: top.rule,
    explanation: top.explanation
  };
};

module.exports = {
  detectBottlenecks
};
