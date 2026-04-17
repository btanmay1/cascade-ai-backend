const express = require('express');
const router = express.Router();

const authRoutes = require('../modules/auth/auth.routes');
const snapshotRoutes = require('../modules/ingestion/snapshot.routes');
const integrationsRoutes = require('../modules/ingestion/integrations.routes');
const scoringRoutes = require('../modules/scoring/scoring.routes');
const bottleneckRoutes = require('../modules/bottleneck/bottleneck.routes');
const recommendationsRoutes = require('../modules/recommendations/recommendations.routes');

// Define API v1 routes
router.use('/v1/auth', authRoutes);
router.use('/v1/snapshot', snapshotRoutes);
router.use('/v1/integrations', integrationsRoutes);
router.use('/v1/scores', scoringRoutes);
router.use('/v1/bottlenecks', bottleneckRoutes);
router.use('/v1/recommendations', recommendationsRoutes);

module.exports = router;
