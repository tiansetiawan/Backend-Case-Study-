const { Sequelize } = require('sequelize');
const config = require('../config/config');

// Buat instance sequelize untuk MySQL
const sequelize = new Sequelize(config.database.url, {
  dialect: config.database.dialect,
  logging: config.database.logging,
  pool: config.database.pool,
  dialectOptions: config.database.dialectOptions,
  retry: config.database.retry
});

// Import models
const ProcessedPost = require('./ProcessedPost');
const SentimentResult = require('./SentimentResult');
const FailedPost = require('./FailedPost');

// Initialize models
const models = {
  ProcessedPost: ProcessedPost(sequelize, Sequelize.DataTypes),
  SentimentResult: SentimentResult(sequelize, Sequelize.DataTypes),
  FailedPost: FailedPost(sequelize, Sequelize.DataTypes)
};

// Associations jika ada
Object.keys(models).forEach(modelName => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

models.sequelize = sequelize;
models.Sequelize = Sequelize;

module.exports = models;