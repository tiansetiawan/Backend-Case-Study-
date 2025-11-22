const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const retryWithJitter = (fn, options = {}) => {
  const {
    maxRetries = 3,
    baseDelay = 1000,
    maxDelay = 60000
  } = options;

  return async (...args) => {
    let lastError;
    
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await fn(...args);
      } catch (error) {
        lastError = error;
        
        if (attempt === maxRetries) {
          console.error(`All ${maxRetries} attempts failed`);
          throw lastError;
        }
        
        // Exponential backoff with jitter
        const delay = Math.min(
          baseDelay * Math.pow(2, attempt) + Math.random() * 1000,
          maxDelay
        );
        
        console.warn(
          `Attempt ${attempt + 1} failed. Retrying in ${delay}ms. Error: ${error.message}`
        );
        
        await sleep(delay);
      }
    }
    
    throw lastError;
  };
};

module.exports = { retryWithJitter, sleep };