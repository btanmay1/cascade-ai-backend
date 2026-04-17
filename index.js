require('dotenv').config();
const express = require('express');
const errorHandler = require('./middleware/error.middleware');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api', routes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, data: null, error: { message: 'Endpoint not found' } });
});

// Error Handling Middleware (must be last)
app.use(errorHandler);

const startNightlyJob = require('./jobs/nightly');

const startServer = async () => {
  try {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      startNightlyJob(); // Start the cron schedule
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
