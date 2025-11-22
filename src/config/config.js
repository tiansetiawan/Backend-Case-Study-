require('dotenv').config();

const config = {
  // Server
  port: process.env.PORT || 8000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Database - MySQL/MariaDB
  database: {
    url: process.env.DATABASE_URL,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 20,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    dialectOptions: {
      // Untuk XAMPP MySQL/MariaDB
      connectTimeout: 60000,
      decimalNumbers: true,
      supportBigNumbers: true,
      bigNumberStrings: true
    },
    define: {
      charset: 'utf8mb4',
      collate: 'utf8mb4_unicode_ci',
      underscored: true
    },
    retry: {
      max: 3
    }
  },
  
  // Redis (opsional)
  redis: {
    url: process.env.REDIS_URL || 'redis://localhost:6379'
  },
  
  // API Keys
  apiKeys: {
    instagram: process.env.INSTAGRAM_API_KEY || 'test-instagram-key',
    tiktok: process.env.TIKTOK_API_KEY || 'test-tiktok-key'
  },
  
  // Rate Limiting
  rateLimiting: {
    requestsPerMinute: parseInt(process.env.REQUESTS_PER_MINUTE) || 60,
    maxRetries: parseInt(process.env.MAX_RETRIES) || 3,
    baseRetryDelay: parseInt(process.env.BASE_RETRY_DELAY) || 1000
  },
  
  // Social Media API URLs
  socialMedia: {
    instagram: {
      baseUrl: process.env.INSTAGRAM_BASE_URL || 'https://graph.instagram.com'
    },
    tiktok: {
      baseUrl: process.env.TIKTOK_BASE_URL || 'https://open.tiktokapis.com'
    }
  }
};

module.exports = config;