const SocialMediaClient = require('./SocialMediaClient');
const config = require('../config/config');

class TikTokClient extends SocialMediaClient {
  constructor() {
    super(
      config.apiKeys.tiktok,
      config.socialMedia.tiktok.baseUrl,
      config.rateLimiting.requestsPerMinute
    );
  }

  async getPosts(keyword, limit = 100) {
    try {
      // Simulasi data untuk testing
      console.log(`Fetching TikTok posts for keyword: ${keyword}`);
      
      // Return mock data untuk testing
      return this.getMockPosts(keyword, limit);
      
      // Untuk production, uncomment berikut:
      // const data = await this.makeRequest('v2/video/search/', {
      //   keyword,
      //   limit
      // });
      // return this.transformResponse(data);

    } catch (error) {
      console.error('TikTok API error:', error);
      throw error;
    }
  }

  getMockPosts(keyword, limit) {
    // Mock data untuk testing
    return [
      {
        id: 'tt_001',
        platform: 'tiktok',
        caption: `Review of indomilk susu products #milk`,
        videoTitle: `Amazing indomilk susu review`,
        comments: [
          {
            id: 'tcomment_001',
            text: 'Great indomilk susu content!',
            author: 'tiktok_user1',
            createdTime: new Date()
          }
        ],
        createdTime: new Date(),
        url: 'https://tiktok.com/video/xyz123',
        originalData: { mock: true }
      },
      {
        id: 'tt_002', 
        platform: 'tiktok',
        caption: `Dancing video`,
        videoTitle: `My dance routine`,
        comments: [],
        createdTime: new Date(),
        url: 'https://tiktok.com/video/uvw456',
        originalData: { mock: true }
      }
    ];
  }

  transformResponse(data) {
    if (!data || !data.data || !data.data.videos) {
      return [];
    }

    return data.data.videos.map(item => ({
      id: item.video_id,
      platform: 'tiktok',
      caption: item.desc || null,
      videoTitle: item.title || null,
      comments: (item.comments || []).map(comment => ({
        id: comment.comment_id,
        text: comment.text,
        author: comment.user?.unique_id,
        createdTime: new Date(comment.create_time * 1000)
      })),
      createdTime: new Date(item.create_time * 1000),
      url: item.share_url,
      originalData: item
    }));
  }
}

module.exports = new TikTokClient();