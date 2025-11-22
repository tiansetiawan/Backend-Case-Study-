const SocialMediaClient = require('./SocialMediaClient');
const config = require('../config/config');

class InstagramClient extends SocialMediaClient {
  constructor() {
    super(
      config.apiKeys.instagram,
      config.socialMedia.instagram.baseUrl,
      config.rateLimiting.requestsPerMinute
    );
  }

  async getPosts(hashtag, limit = 100) {
    try {
      // Simulasi data untuk testing (karena kita tidak punya API key real)
      console.log(`Fetching Instagram posts for hashtag: ${hashtag}`);
      
      // Return mock data untuk testing
      return this.getMockPosts(hashtag, limit);
      
      // Untuk production, uncomment berikut:
      // const data = await this.makeRequest('v1.0/hashtags/search', {
      //   hashtag,
      //   limit,
      //   fields: 'id,caption,comments,permalink,timestamp'
      // });
      // return this.transformResponse(data);

    } catch (error) {
      console.error('Instagram API error:', error);
      throw error;
    }
  }

  getMockPosts(hashtag, limit) {
    // Mock data untuk testing
    return [
      {
        id: 'ig_001',
        platform: 'instagram',
        caption: `Check out this amazing indomilk susu product! #${hashtag}`,
        videoTitle: null,
        comments: [
          {
            id: 'comment_001',
            text: 'I love indomilk susu too!',
            author: 'user1',
            createdTime: new Date()
          }
        ],
        createdTime: new Date(),
        url: 'https://instagram.com/p/abc123',
        originalData: { mock: true }
      },
      {
        id: 'ig_002',
        platform: 'instagram',
        caption: `Just bought some milk today`,
        videoTitle: null,
        comments: [],
        createdTime: new Date(),
        url: 'https://instagram.com/p/def456',
        originalData: { mock: true }
      }
    ];
  }

  transformResponse(data) {
    if (!data || !data.data) {
      return [];
    }

    return data.data.map(item => ({
      id: item.id,
      platform: 'instagram',
      caption: item.caption || null,
      videoTitle: null,
      comments: (item.comments?.data || []).map(comment => ({
        id: comment.id,
        text: comment.text,
        author: comment.from?.username,
        createdTime: new Date(comment.timestamp)
      })),
      createdTime: new Date(item.timestamp),
      url: item.permalink,
      originalData: item
    }));
  }
}

module.exports = new InstagramClient();