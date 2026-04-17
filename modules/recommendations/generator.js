const humanRecommendations = {
  sleep_deficit: [
    "Leave your phone charging in another room tonight to physically eliminate late-night doomscrolling.",
    "Force a hard cutoff time at 9:30 PM and read physical fiction pages to aggressively signal your brain to downregulate."
  ],
  meeting_overload: [
    "Cancel or tentatively decline at least one recurring meeting tomorrow by asking them to send you an asynchronous update instead.",
    "Block your calendar right now with a massive 'DO NOT BOOK' chunk for tomorrow morning to violently defend your deep work time."
  ],
  budget_breach: [
    "Enforce a zero-spend day tomorrow by deleting your food delivery apps for the next 24 hours to eliminate the temptation.",
    "Shift your focus to a low-cost dopamine hit tonight, like cooking a meal from pantry staples or organizing your physical space."
  ],
  screen_overuse: [
    "Turn your phone display to grayscale immediately. It strips away the psychological hook of vibrant app icons.",
    "Commit to a strict 20-20-20 rule tomorrow: Every 20 minutes, forcibly stare at an object 20 feet away for 20 seconds to reset eye strain."
  ],
  social_isolation_stress: [
    "Send a short, unscripted voice note to a friend you haven't spoken to in a month right now. Don't overthink it.",
    "Schedule a physical walk-and-talk coffee with a colleague tomorrow instead of doing another sterile Zoom sync."
  ],
  recovery_deficit: [
    "Do 5 minutes of physiological sigh breathing (double inhale, long exhale) right before your next stressful task to manually crash your cortisol.",
    "Take a brutally cold 60-second shower tomorrow morning to jumpstart your vagus nerve and forcefully reset your autonomic system."
  ]
};

/**
 * Maps a single bottleneck to highly actionable, human recommendations
 * @param {string|null} bottleneckRule The rule identifier from the detector
 * @returns {Array} Array of string recommendations
 */
const generateRecommendations = (bottleneckRule) => {
  if (!bottleneckRule) {
    return [
      "Maintain your current momentum. All systems are running optimally.",
      "Check your dashboard tomorrow morning to protect your current streak."
    ];
  }
  
  return humanRecommendations[bottleneckRule] || [
    "Step away from your workstation immediately and take a 10-minute walk outside.",
    "Drink a large glass of water and disconnect from all devices for the next hour."
  ];
};

module.exports = {
  generateRecommendations
};
