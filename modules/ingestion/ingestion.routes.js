const express = require('express');
const router = express.Router();
const authMiddleware = require('../../middleware/auth.middleware');
const { formatResponse } = require('../../utils/response.util');

router.get('/', authMiddleware, async (req, res, next) => {
  try {
    res.json(formatResponse(true, { message: 'Ingestion module' }));
  } catch (error) {
    next(error);
  }
});

module.exports = router;
