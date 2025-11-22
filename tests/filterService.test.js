const FilterService = require('../src/services/FilterService');

describe('FilterService', () => {
  test('should normalize text correctly', () => {
    const text = 'Café Indomilk SÚSU  ';
    const normalized = FilterService.normalizeText(text);
    expect(normalized).toBe('cafe indomilk susu');
  });

  test('should detect both keywords in text', () => {
    const text = 'I love Indomilk susu products!';
    const contains = FilterService.containsBothKeywords(text, 'indomilk', 'susu');
    expect(contains).toBe(true);
  });

  test('should filter post with matching caption', () => {
    const post = {
      id: '1',
      platform: 'instagram',
      caption: 'Great Indomilk susu product!',
      comments: [],
      createdTime: new Date()
    };

    const result = FilterService.filterPost(post, 'indomilk', 'susu');
    expect(result).not.toBeNull();
    expect(result.matchedField).toBe('caption');
  });
});