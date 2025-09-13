module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests/unit'],
  testMatch: [
    '**/__tests__/**/*.ts',
    '**/?(*.)+(spec|test).ts'
  ],
  transform: {
    '^.+\\.ts$': 'ts-jest',
  },
  collectCoverageFrom: [
    'pages/**/*.ts',
    'utils/**/*.ts',
    '!**/*.d.ts',
    '!**/node_modules/**',
    '!**/dist/**',
    '!**/test-results/**',
    '!**/playwright-report/**',
    '!**/allure-results/**',
    '!**/allure-report/**'
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/$1'
  },
  testTimeout: 10000,
  verbose: true,
  // Ignore Playwright test files
  testPathIgnorePatterns: [
    '/node_modules/',
    '/test-results/',
    '/playwright-report/',
    '/allure-results/',
    '/allure-report/',
    '/tests/.*\\.spec\\.ts$' // Ignore Playwright spec files
  ]
};
