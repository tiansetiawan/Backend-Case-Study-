const Queue = require('bull');
const config = require('../config/config');
const logger = require('../utils/logger');

// Simple in-memory queue untuk development (jika Redis tidak tersedia)
let memoryQueue = [];
let isProcessing = false;

class SimpleQueue {
  constructor() {
    this.jobs = [];
    this.processing = false;
  }

  async add(name, data, options = {}) {
    const job = {
      id: Date.now().toString(),
      name,
      data,
      options,
      timestamp: new Date()
    };
    
    this.jobs.push(job);
    this.processQueue();
    
    return job;
  }

  async processQueue() {
    if (this.processing || this.jobs.length === 0) return;
    
    this.processing = true;
    
    while (this.jobs.length > 0) {
      const job = this.jobs.shift();
      try {
        console.log(`Processing job ${job.id}: ${job.name}`, job.data);
        // Simulate processing
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log(`Job ${job.id} completed`);
      } catch (error) {
        console.error(`Job ${job.id} failed:`, error);
      }
    }
    
    this.processing = false;
  }
}

// Gunakan Redis jika tersedia,否则 gunakan in-memory queue
let monitoringQueue;

try {
  const redisConfig = {
    redis: {
      host: 'localhost',
      port: 6379,
      ...(config.redis.url && { url: config.redis.url })
    }
  };
  monitoringQueue = new Queue('social media monitoring', redisConfig);
  
  monitoringQueue.process('monitor', async (job) => {
    const { brand, keyword } = job.data;
    logger.info(`Processing monitoring job for ${brand} - ${keyword}`);
    
    // Simulasi processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return { 
      status: 'completed', 
      brand, 
      keyword,
      message: `Processed monitoring for ${brand} - ${keyword}` 
    };
  });

  monitoringQueue.on('failed', (job, err) => {
    logger.error(`Job ${job.id} failed: ${err.message}`);
  });

} catch (error) {
  console.log('Redis not available, using in-memory queue');
  monitoringQueue = new SimpleQueue();
}

module.exports = monitoringQueue;