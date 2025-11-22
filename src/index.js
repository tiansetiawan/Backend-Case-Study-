const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const config = require('./config/config');
const logger = require('./utils/logger');
const models = require('./models');

// Import routes
const monitorRoutes = require('./routes/monitor');

const app = express();
const PORT = config.port;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/monitor', monitorRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Social Media Sentiment Monitor API',
    version: '1.0.0',
    database: config.database.dialect,
    status: 'running'
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  logger.error('Unhandled error:', error);
  res.status(500).json({
    error: 'Internal server error',
    ...(config.nodeEnv === 'development' && { details: error.message })
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Initialize database and start server
async function startServer() {
  try {
    // Test database connection
    await models.sequelize.authenticate();
    logger.info('MySQL database connection established successfully.');
    
    // Sync database - create tables jika belum ada
    if (config.nodeEnv === 'development') {
      logger.info('Syncing database tables...');
      await models.sequelize.sync({ force: false });
      logger.info('MySQL database synchronized successfully');
    }
    
    app.listen(PORT, () => {
      logger.info(`🚀 Server running on port ${PORT}`);
      logger.info(`📍 Environment: ${config.nodeEnv}`);
      logger.info(`🗃️  Database: ${config.database.dialect}`);
      logger.info(`🔗 API URL: http://localhost:${PORT}`);
      logger.info(`📊 Monitor API: http://localhost:${PORT}/api/monitor/health`);
    });
  } catch (error) {
    logger.error('Unable to start server:', error);
    
    // Specific error handling untuk MySQL
    if (error.name === 'SequelizeConnectionError') {
      console.error('\n=== MySQL Connection Error ===');
      console.error('1. Pastikan XAMPP MySQL berjalan');
      console.error('2. Pastikan database "sentiment_db" sudah dibuat');
      console.error('3. Check kredensial di file .env');
      console.error('4. Default XAMPP: user=root, password=(kosong)');
      console.error('==============================\n');
    } else if (error.name === 'SequelizeDatabaseError') {
      console.error('\n=== Database Error ===');
      console.error('Error:', error.message);
      console.error('SQL:', error.sql);
      console.error('==============================\n');
    }
    
    // Tetap jalankan server meski database error (fallback to mock data)
    console.log('⚠️  Running in mock data mode due to database error');
    
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT} (mock mode)`);
      console.log(`📍 Environment: ${config.nodeEnv}`);
      console.log(`🔗 API URL: http://localhost:${PORT}`);
    });
  }
}

// Graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('SIGTERM received, shutting down gracefully');
  try {
    await models.sequelize.close();
  } catch (error) {
    console.error('Error closing database connection:', error);
  }
  process.exit(0);
});

process.on('SIGINT', async () => {
  logger.info('SIGINT received, shutting down gracefully');
  try {
    await models.sequelize.close();
  } catch (error) {
    console.error('Error closing database connection:', error);
  }
  process.exit(0);
});

startServer();

module.exports = app;