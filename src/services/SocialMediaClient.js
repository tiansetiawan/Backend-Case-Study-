const axios = require('axios');

class SocialMediaClient {
  constructor(apiKey, baseUrl, requestsPerMinute = 60) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
    this.requestsPerMinute = requestsPerMinute;
    this.lastRequestTime = 0;
    this.requestCount = 0;
    this.minInterval = 60000 / requestsPerMinute; // ms between requests
    
    this.axiosInstance = axios.create({
      baseURL: baseUrl,
      timeout: 30000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; SentimentMonitor/1.0)',
        'Authorization': `Bearer ${apiKey}`
      }
    });
  }

  async makeRequest(endpoint, params = {}) {
    // Implement rate limiting manual
    const now = Date.now();
    const timeSinceLastRequest = now - this.lastRequestTime;
    
    if (timeSinceLastRequest < this.minInterval) {
      const waitTime = this.minInterval - timeSinceLastRequest;
      // Add jitter untuk anti-bot detection
      const jitter = Math.random() * 500;
      await new Promise(resolve => setTimeout(resolve, waitTime + jitter));
    }
    
    this.lastRequestTime = Date.now();
    
    try {
      const response = await this.axiosInstance.get(endpoint, { params });
      return response.data;
    } catch (error) {
      if (error.response && error.response.status === 429) {
        // Rate limited, wait longer
        const retryAfter = parseInt(error.response.headers['retry-after']) || 60;
        await new Promise(resolve => setTimeout(resolve, retryAfter * 1000));
        return this.makeRequest(endpoint, params); // Retry
      }
      throw new Error(`API request failed: ${error.message}`);
    }
  }
}

module.exports = SocialMediaClient;