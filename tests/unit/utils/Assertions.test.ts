import { Assertions } from '../../../utils/Assertions';

// Mock Playwright expect
jest.mock('@playwright/test', () => ({
  expect: jest.fn()
}));

// Mock Logger
jest.mock('../../../utils/Logger', () => ({
  Logger: {
    log: jest.fn(),
    error: jest.fn()
  }
}));

describe('Assertions', () => {
  const mockExpect = require('@playwright/test').expect;
  const mockLogger = require('../../../utils/Logger').Logger;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('validatePriceMatch', () => {
    it('should pass when prices match', async () => {
      const mockToBe = jest.fn();
      mockExpect.mockReturnValue({ toBe: mockToBe });

      await Assertions.validatePriceMatch('$299.99', '$299.99', 'test context');

      expect(mockExpect).toHaveBeenCalledWith('$299.99');
      expect(mockToBe).toHaveBeenCalledWith('$299.99');
      expect(mockLogger.log).toHaveBeenCalledWith('✓ Price validation passed for test context: $299.99');
    });

    it('should throw error when prices do not match', async () => {
      const mockToBe = jest.fn().mockImplementation(() => {
        throw new Error('Prices do not match');
      });
      mockExpect.mockReturnValue({ toBe: mockToBe });

      await expect(
        Assertions.validatePriceMatch('$299.99', '$199.99', 'test context')
      ).rejects.toThrow('Prices do not match');

      expect(mockLogger.error).toHaveBeenCalledWith(
        '✗ Price validation failed for test context. Expected: $299.99, Actual: $199.99'
      );
    });
  });

  describe('validateCartCount', () => {
    it('should pass when cart count matches', async () => {
      const mockToBeVisible = jest.fn();
      const mockPage = {
        getByRole: jest.fn().mockReturnValue('mockElement')
      };

      mockExpect.mockReturnValue({
        toBeVisible: mockToBeVisible
      });

      await Assertions.validateCartCount(mockPage, 3);

      expect(mockPage.getByRole).toHaveBeenCalledWith('link', { name: 'Cart 3 items' });
      expect(mockExpect).toHaveBeenCalledWith('mockElement');
      expect(mockToBeVisible).toHaveBeenCalled();
      expect(mockLogger.log).toHaveBeenCalledWith('✓ Cart count validation passed: 3 items');
    });

    it('should throw error when cart count does not match', async () => {
      const mockPage = {
        getByRole: jest.fn().mockReturnValue('mockElement')
      };

      mockExpect.mockReturnValue({
        toBeVisible: jest.fn().mockImplementation(() => {
          throw new Error('Element not visible');
        })
      });

      await expect(
        Assertions.validateCartCount(mockPage, 3)
      ).rejects.toThrow('Element not visible');

      expect(mockLogger.error).toHaveBeenCalledWith('✗ Cart count validation failed. Expected: 3 items');
    });
  });

  describe('validateRemovalConfirmation', () => {
    it('should pass when confirmation text contains expected text', async () => {
      const mockToContain = jest.fn();
      mockExpect.mockReturnValue({ toContain: mockToContain });

      await Assertions.validateRemovalConfirmation('Item has been removed from cart', 'Test Item');

      expect(mockExpect).toHaveBeenCalledWith('Item has been removed from cart');
      expect(mockToContain).toHaveBeenCalledWith('has been removed');
      expect(mockLogger.log).toHaveBeenCalledWith('✓ Removal confirmation validation passed: Item has been removed from cart');
    });

    it('should throw error when confirmation text does not contain expected text', async () => {
      const mockToContain = jest.fn().mockImplementation(() => {
        throw new Error('Text does not contain expected value');
      });
      mockExpect.mockReturnValue({ toContain: mockToContain });

      await expect(
        Assertions.validateRemovalConfirmation('Item added to cart', 'Test Item')
      ).rejects.toThrow('Text does not contain expected value');

      expect(mockLogger.error).toHaveBeenCalledWith(
        '✗ Removal confirmation validation failed. Expected to contain \'has been removed\', got: Item added to cart'
      );
    });
  });
});
