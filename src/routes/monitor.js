const express = require('express');
const router = express.Router();
const monitoringQueue = require('../workers/queue');
const FilterService = require('../services/FilterService');

// Mock database functions untuk testing
const mockDB = {
  findAndCountAll: async (query) => {
    console.log('Mock DB query:', query);
    return {
      count: 2,
      rows: [
        {
          id: '1',
          brand: 'indomilk',
          keyword: 'susu',
          matchedText: 'Great indomilk susu product!',
          matchedField: 'caption',
          createdAt: new Date()
        },
        {
          id: '2', 
          brand: 'indomilk',
          keyword: 'susu',
          matchedText: 'Love this indomilk susu',
          matchedField: 'comment_123',
          createdAt: new Date()
        }
      ]
    };
  }
};

// Start monitoring for brand and keyword
router.post('/:brand/:keyword', async (req, res) => {
  try {
    const { brand, keyword } = req.params;
    
    console.log(`Starting monitoring for ${brand} - ${keyword}`);
    
    // Add job to queue
    await monitoringQueue.add('monitor', { brand, keyword }, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 1000
      }
    });
    
    res.json({
      status: 'monitoring_started',
      brand,
      keyword,
      message: 'Monitoring process started in background',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error starting monitoring:', error);
    res.status(500).json({
      error: 'Failed to start monitoring',
      details: error.message
    });
  }
});

// Get results for brand and keyword
router.get('/:brand/:keyword', async (req, res) => {
  try {
    const { brand, keyword } = req.params;
    const { page = 1, limit = 50 } = req.query;
    
    console.log(`Fetching results for ${brand} - ${keyword}`);
    
    // Use mock data untuk testing
    const results = await mockDB.findAndCountAll({
      where: { brand, keyword },
      limit: parseInt(limit),
      offset: (page - 1) * limit
    });
    
    res.json({
      brand,
      keyword,
      total: results.count,
      page: parseInt(page),
      totalPages: Math.ceil(results.count / limit),
      data: results.rows
    });
  } catch (error) {
    console.error('Error fetching results:', error);
    res.status(500).json({
      error: 'Failed to fetch results',
      details: error.message
    });
  }
});

// Test filtering endpoint
router.post('/test/filter', async (req, res) => {
  try {
    const { posts, brand, keyword } = req.body;
    
    const filteredPosts = FilterService.filterPosts(posts, brand, keyword);
    
    res.json({
      brand,
      keyword,
      totalPosts: posts.length,
      filteredCount: filteredPosts.length,
      filteredPosts
    });
  } catch (error) {
    console.error('Error testing filter:', error);
    res.status(500).json({
      error: 'Filter test failed',
      details: error.message
    });
  }
});

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'sentiment-monitor',
    database: 'mysql',
    environment: process.env.NODE_ENV || 'development'
  });
});

module.exports = router;