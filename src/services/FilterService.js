class FilterService {
  normalizeText(text) {
    if (!text) return '';
    
    // Remove diacritics and convert to lowercase
    return text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  containsBothKeywords(text, brand, keyword) {
    if (!text) return false;
    
    const normalizedText = this.normalizeText(text);
    const normalizedBrand = this.normalizeText(brand);
    const normalizedKeyword = this.normalizeText(keyword);
    
    return normalizedText.includes(normalizedBrand) && 
           normalizedText.includes(normalizedKeyword);
  }

  filterPost(post, brand, keyword) {
    // Check main caption
    if (post.caption && this.containsBothKeywords(post.caption, brand, keyword)) {
      return {
        post,
        matchedText: post.caption,
        matchedField: 'caption'
      };
    }
    
    // Check video title (TikTok)
    if (post.videoTitle && this.containsBothKeywords(post.videoTitle, brand, keyword)) {
      return {
        post,
        matchedText: post.videoTitle,
        matchedField: 'video_title'
      };
    }
    
    // Check comments
    if (post.comments && post.comments.length > 0) {
      for (const comment of post.comments) {
        if (this.containsBothKeywords(comment.text, brand, keyword)) {
          return {
            post,
            matchedText: comment.text,
            matchedField: `comment_${comment.id}`
          };
        }
      }
    }
    
    return null;
  }

  filterPosts(posts, brand, keyword) {
    return posts
      .map(post => this.filterPost(post, brand, keyword))
      .filter(Boolean);
  }
}

module.exports = new FilterService();