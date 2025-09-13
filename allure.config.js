const { defineConfig } = require('allure-playwright');

module.exports = defineConfig({
  // Directory to store allure results
  resultsDir: 'allure-results',
  // Directory to store allure report
  reportDir: 'allure-report',
  // Clean previous results before running tests
  cleanResultsDir: true,
  // Test environment
  environment: {
    browser: 'chromium',
    baseUrl: 'https://www.balsamhill.com/',
    testType: 'E2E'
  }
});
