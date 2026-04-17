const cron = require('node-cron');
const jwt = require('jsonwebtoken');
const prisma = require('../utils/prisma.util');

const triggerUserIntegrationsAndScoring = async (user) => {
  // Generate a short-lived token to simulate an authenticated request for the cron job
  const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET || 'super_secret_jwt_key_change_me_in_production', { expiresIn: '15m' });
  const headers = {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };

  const PORT = process.env.PORT || 3000;
  const baseUrl = `http://localhost:${PORT}`;

  const endpoints = [
    `${baseUrl}/api/v1/integrations/health`,
    `${baseUrl}/api/v1/integrations/calendar`,
    `${baseUrl}/api/v1/integrations/finance`,
    `${baseUrl}/api/v1/integrations/device`,
    `${baseUrl}/api/v1/scores/compute`
  ];

  for (const url of endpoints) {
    // Node 18+ has native fetch
    const response = await fetch(url, { method: 'POST', headers });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Failed to call ${url}: ${response.status} ${errText}`);
    }
  }
};

const startNightlyJob = () => {
  // Run at 9 PM daily (minute: 0, hour: 21)
  cron.schedule('0 21 * * *', async () => {
    console.log('--- Starting Nightly Integration & Scoring Job ---');
    try {
      const users = await prisma.user.findMany();
      for (const user of users) {
        try {
          await triggerUserIntegrationsAndScoring(user);
          console.log(`[Success] Processed nightly job for user ${user.id} (${user.email})`);
        } catch (err) {
          console.error(`[Error] Failed nightly job for user ${user.id}:`, err.message);
        }
      }
    } catch (globalErr) {
      console.error('Failed to fetch users for nightly job:', globalErr);
    }
    console.log('--- Finished Nightly Job ---');
  });
};

module.exports = startNightlyJob;
