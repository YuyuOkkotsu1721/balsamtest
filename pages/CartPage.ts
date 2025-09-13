import { Page, Locator } from '@playwright/test';

export class CartPage {
  protected page: Page;
  private cartLink = () => this.page.getByRole('link', { name: 'Cart 1 items' });
  private priceElement = () => this.page.locator('div').filter({ hasText: /^\$\d+(\.\d{2})?$/ });
  private removeButton = () => this.page.getByTestId('cc-btn-remove-0');
  private removalConfirmation = () => this.page.locator('a').filter({ hasText: 'has been' });

  constructor(page: Page) {
    this.page = page;
  }

  async waitForElement(locator: Locator, timeout: number = 240000): Promise<void> {
    await locator.waitFor({ timeout });
  }

  async clickElement(locator: Locator, timeout: number = 240000): Promise<void> {
    await this.waitForElement(locator, timeout);
    await locator.click({ timeout });
    console.log('Element clicked successfully');
  }

  async getText(locator: Locator): Promise<string> {
    await this.waitForElement(locator);
    const text = await locator.textContent();
    console.log(`Text retrieved: ${text}`);
    return text || '';
  }

  async isElementVisible(locator: Locator): Promise<boolean> {
    try {
      await locator.waitFor({ timeout: 5000 });
      return await locator.isVisible();
    } catch {
      return false;
    }
  }

  async clickCartLink(): Promise<void> {
    await this.clickElement(this.cartLink());
    console.log('Cart link clicked');
  }

  async getCartPrice(): Promise<string> {
    // Wait for any div with price text to be visible
    await this.page.waitForSelector('div:has-text("$")', { timeout: 240000 });
    
    // Wait until a div containing a price (with $) is visible
    await this.page.waitForFunction(() => {
      const divs = document.querySelectorAll('div');
      return Array.from(divs).some(div => /^\$\d+(\.\d{2})?$/.test(div.textContent || ''));
    }, { timeout: 240000 });
    
    const price = await this.getText(this.priceElement().first());
    // Extract just the price part if there's additional text
    const priceMatch = price.match(/\$\d+(\.\d{2})?/);
    const extractedPrice = priceMatch ? priceMatch[0] : price;
    console.log(`Cart price: ${extractedPrice}`);
    return extractedPrice;
  }

  async removeItem(): Promise<string> {
    await this.clickElement(this.removeButton());
    await this.waitForElement(this.removalConfirmation());
    const confirmationText = await this.getText(this.removalConfirmation());
    console.log(`Removal confirmation: ${confirmationText}`);
    return confirmationText;
  }

  async isCartEmpty(): Promise<boolean> {
    return !(await this.isElementVisible(this.cartLink()));
  }
}