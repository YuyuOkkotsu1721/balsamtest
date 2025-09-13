import { expect } from '@playwright/test';
import { Logger } from './Logger';

export class Assertions {
  static async validatePriceMatch(price1: string, price2: string, context: string): Promise<void> {
    try {
      expect(price1).toBe(price2);
      Logger.log(`✓ Price validation passed for ${context}: ${price1}`);
    } catch (error) {
      Logger.error(`✗ Price validation failed for ${context}. Expected: ${price1}, Actual: ${price2}`);
      throw error;
    }
  }

  static async validateCartCount(page: any, expectedCount: number): Promise<void> {
    try {
      await expect(page.getByRole('link', { name: `Cart ${expectedCount} items` })).toBeVisible();
      Logger.log(`✓ Cart count validation passed: ${expectedCount} items`);
    } catch (error) {
      Logger.error(`✗ Cart count validation failed. Expected: ${expectedCount} items`);
      throw error;
    }
  }

  static async validateRemovalConfirmation(confirmationText: string, expectedItemName: string): Promise<void> {
    try {
      expect(confirmationText).toContain('has been removed');
      Logger.log(`✓ Removal confirmation validation passed: ${confirmationText}`);
    } catch (error) {
      Logger.error(`✗ Removal confirmation validation failed. Expected to contain 'has been removed', got: ${confirmationText}`);
      throw error;
    }
  }
}
