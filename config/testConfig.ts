export const TestConfig = {
  baseUrl: 'https://www.balsamhill.com/',
  searchTerm: 'Christmas Tree',
  timeouts: {
    default: 240000,
    navigation: 240000,
    action: 240000
  },
  browsers: ['chromium'] as const
};
