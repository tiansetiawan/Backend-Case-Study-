const FilterService = require('./src/services/FilterService');

// Test data
const testPosts = [
  {
    id: '1',
    platform: 'instagram',
    caption: 'I love indomilk susu products! They are amazing.',
    comments: [],
    createdTime: new Date(),
    url: 'http://example.com/1'
  },
  {
    id: '2',
    platform: 'tiktok',
    caption: 'Just drinking regular milk today',
    comments: [
      {
        id: 'c1',
        text: 'You should try indomilk susu instead!',
        author: 'user1',
        createdTime: new Date()
      }
    ],
    createdTime: new Date(),
    url: 'http://example.com/2'
  },
  {
    id: '3',
    platform: 'instagram',
    caption: 'Beautiful day outside',
    comments: [],
    createdTime: new Date(),
    url: 'http://example.com/3'
  }
];

console.log('🧪 Testing Filter Service...\n');

// Test 1: Filter posts with brand "indomilk" and keyword "susu"
console.log('Test 1: Filtering posts with "indomilk" and "susu"');
const filtered = FilterService.filterPosts(testPosts, 'indomilk', 'susu');
console.log(`Found ${filtered.length} matching posts:`);
filtered.forEach((post, index) => {
  console.log(`${index + 1}. Post ID: ${post.post.id}`);
  console.log(`   Matched Field: ${post.matchedField}`);
  console.log(`   Matched Text: ${post.matchedText.substring(0, 50)}...`);
});

// Test 2: Test text normalization
console.log('\nTest 2: Text Normalization');
const testText = 'Café Indomilk SÚSU 2024!';
const normalized = FilterService.normalizeText(testText);
console.log(`Original: "${testText}"`);
console.log(`Normalized: "${normalized}"`);

// Test 3: Test keyword detection
console.log('\nTest 3: Keyword Detection');
const testCases = [
  { text: 'I love indomilk susu', brand: 'indomilk', keyword: 'susu', expected: true },
  { text: 'INDOMILK is great SUSU', brand: 'indomilk', keyword: 'susu', expected: true },
  { text: 'Just regular milk', brand: 'indomilk', keyword: 'susu', expected: false },
  { text: 'indomilk only', brand: 'indomilk', keyword: 'susu', expected: false },
];

testCases.forEach((testCase, index) => {
  const result = FilterService.containsBothKeywords(testCase.text, testCase.brand, testCase.keyword);
  const status = result === testCase.expected ? '✅ PASS' : '❌ FAIL';
  console.log(`${index + 1}. ${status}: "${testCase.text}" -> ${result}`);
});

console.log('\n🎉 Filter Service Tests Completed!');