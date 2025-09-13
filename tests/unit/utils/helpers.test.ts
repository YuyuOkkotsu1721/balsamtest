import { Helpers } from '../../../utils/helpers';

describe('Helpers', () => {
  describe('formatPrice', () => {
    it('should format price string correctly', () => {
      expect(Helpers.formatPrice('$299.99')).toBe(299.99);
      expect(Helpers.formatPrice('$1,299.99')).toBe(1299.99);
      expect(Helpers.formatPrice('299.99')).toBe(299.99);
      expect(Helpers.formatPrice('$0.00')).toBe(0);
    });

    it('should handle empty string', () => {
      expect(Helpers.formatPrice('')).toBeNaN();
    });

    it('should handle invalid price strings', () => {
      expect(Helpers.formatPrice('invalid')).toBeNaN();
      expect(Helpers.formatPrice('$')).toBeNaN();
    });
  });

  describe('isValidEmail', () => {
    it('should validate correct email formats', () => {
      expect(Helpers.isValidEmail('test@example.com')).toBe(true);
      expect(Helpers.isValidEmail('user.name@domain.co.uk')).toBe(true);
      expect(Helpers.isValidEmail('test+tag@example.org')).toBe(true);
      expect(Helpers.isValidEmail('user123@test-domain.com')).toBe(true);
    });

    it('should reject invalid email formats', () => {
      expect(Helpers.isValidEmail('invalid-email')).toBe(false);
      expect(Helpers.isValidEmail('@example.com')).toBe(false);
      expect(Helpers.isValidEmail('test@')).toBe(false);
      expect(Helpers.isValidEmail('')).toBe(false);
      expect(Helpers.isValidEmail('test..test@example.com')).toBe(false);
      expect(Helpers.isValidEmail('test@example')).toBe(false);
    });

    it('should work with custom Jest matcher', () => {
      expect('test@example.com').toBeValidEmail();
      expect('invalid-email').not.toBeValidEmail();
    });
  });

  describe('generateRandomString', () => {
    it('should generate string of correct length', () => {
      const result = Helpers.generateRandomString(10);
      expect(result).toHaveLength(10);
    });

    it('should generate different strings on multiple calls', () => {
      const result1 = Helpers.generateRandomString(10);
      const result2 = Helpers.generateRandomString(10);
      expect(result1).not.toBe(result2);
    });

    it('should handle zero length', () => {
      const result = Helpers.generateRandomString(0);
      expect(result).toBe('');
    });

    it('should only contain valid characters', () => {
      const result = Helpers.generateRandomString(100);
      const validChars = /^[A-Za-z0-9]+$/;
      expect(result).toMatch(validChars);
    });
  });

  describe('wait', () => {
    it('should wait for specified time', async () => {
      const start = Date.now();
      await Helpers.wait(100);
      const end = Date.now();
      
      expect(end - start).toBeGreaterThanOrEqual(100);
    });

    it('should resolve after waiting', async () => {
      await expect(Helpers.wait(10)).resolves.toBeUndefined();
    });
  });

  describe('truncateString', () => {
    it('should truncate long strings', () => {
      const longString = 'This is a very long string that should be truncated';
      const result = Helpers.truncateString(longString, 20);
      
      expect(result).toBe('This is a very lo...');
      expect(result.length).toBe(20);
    });

    it('should not truncate short strings', () => {
      const shortString = 'Short';
      const result = Helpers.truncateString(shortString, 20);
      
      expect(result).toBe('Short');
    });

    it('should handle empty string', () => {
      const result = Helpers.truncateString('', 10);
      expect(result).toBe('');
    });

    it('should handle exact length strings', () => {
      const exactString = 'Exactly';
      const result = Helpers.truncateString(exactString, 7);
      
      expect(result).toBe('Exactly');
    });
  });

  describe('capitalizeFirst', () => {
    it('should capitalize first letter', () => {
      expect(Helpers.capitalizeFirst('hello')).toBe('Hello');
      expect(Helpers.capitalizeFirst('WORLD')).toBe('World');
      expect(Helpers.capitalizeFirst('test')).toBe('Test');
    });

    it('should handle empty string', () => {
      expect(Helpers.capitalizeFirst('')).toBe('');
    });

    it('should handle single character', () => {
      expect(Helpers.capitalizeFirst('a')).toBe('A');
      expect(Helpers.capitalizeFirst('Z')).toBe('Z');
    });

    it('should handle mixed case', () => {
      expect(Helpers.capitalizeFirst('hELLo WoRLd')).toBe('Hello world');
    });
  });
});
