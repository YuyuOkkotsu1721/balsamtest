# Unit Tests with Jest

This directory contains unit tests for the Balsam Hill automation framework using Jest.

## Running Tests

```bash
# Run all unit tests
npm run test:unit

# Run unit tests in watch mode
npm run test:unit:watch

# Run unit tests with coverage
npm run test:unit:coverage
```

## Test Structure

- `utils/` - Tests for utility functions and classes
  - `Logger.test.ts` - Tests for the Logger utility class
  - `Assertions.test.ts` - Tests for the Assertions utility class
  - `helpers.test.ts` - Tests for the Helpers utility class
- `pages/` - Tests for page object model classes
  - `ProductPage.test.ts` - Tests for the ProductPage class

## Writing Tests

1. Create test files with `.test.ts` or `.spec.ts` extension
2. Place them in the appropriate subdirectory
3. Use Jest's `describe` and `it` functions
4. Mock external dependencies using Jest's mocking capabilities

## Example Test

```typescript
import { MyClass } from '../../../src/MyClass';

describe('MyClass', () => {
  it('should do something', () => {
    const instance = new MyClass();
    expect(instance.someMethod()).toBe('expected result');
  });
});
```

## Coverage

Coverage reports are generated in the `coverage/` directory when running `npm run test:unit:coverage`.

## Custom Matchers

The setup includes a custom Jest matcher for email validation:

```typescript
expect('test@example.com').toBeValidEmail();
expect('invalid-email').not.toBeValidEmail();
```

## Mocking

The tests use Jest's mocking capabilities to mock:
- Playwright dependencies (Page, Locator)
- Console methods
- External modules

## Test Configuration

Jest is configured in `jest.config.js` with:
- TypeScript support via ts-jest
- Coverage collection from source files
- Custom setup file for global configuration
- Path mapping support for `@/*` imports
