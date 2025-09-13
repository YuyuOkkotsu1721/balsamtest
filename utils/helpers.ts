/**
 * Utility functions for common operations
 */

export class Helpers {
  /**
   * Formats a price string by removing currency symbols and converting to number
   * @param priceString - The price string to format
   * @returns The formatted price as a number
   */
  static formatPrice(priceString: string): number {
    const cleanedPrice = priceString.replace(/[$,]/g, '');
    return parseFloat(cleanedPrice);
  }

  /**
   * Validates if a string is a valid email format
   * @param email - The email string to validate
   * @returns True if valid email format, false otherwise
   */
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && !email.includes('..');
  }

  /**
   * Generates a random string of specified length
   * @param length - The length of the random string
   * @returns A random string
   */
  static generateRandomString(length: number): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Waits for a specified amount of time
   * @param ms - Milliseconds to wait
   * @returns Promise that resolves after the specified time
   */
  static async wait(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Truncates a string to specified length and adds ellipsis
   * @param str - The string to truncate
   * @param maxLength - Maximum length of the string
   * @returns Truncated string with ellipsis if needed
   */
  static truncateString(str: string, maxLength: number): string {
    if (str.length <= maxLength) {
      return str;
    }
    return str.substring(0, maxLength - 3) + '...';
  }

  /**
   * Capitalizes the first letter of a string
   * @param str - The string to capitalize
   * @returns String with first letter capitalized
   */
  static capitalizeFirst(str: string): string {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }
}
