import { Page, Locator } from '@playwright/test';

export class HomePage {
  protected page: Page;
  private searchInput = () => this.page.getByTestId('constructor-search-input');
  private searchSubmitButton = () => this.page.getByTestId('constructor-search-submit');
  private searchResultsGrid = () => this.page.locator('div.undefined.search-results-grid.server-side-results div.row div.col-md-4.col-12');

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(url: string, maxRetries: number = 3): Promise<void> {
    let lastError: Error | null = null;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`Navigation attempt ${attempt}/${maxRetries} to: ${url}`);
        
        await this.page.goto(url, { 
          waitUntil: 'domcontentloaded', 
          timeout: 240000 
        });
        
        console.log(`✓ Successfully navigated to: ${url}`);
        return;
        
      } catch (error) {
        lastError = error as Error;
        console.log(`✗ Navigation attempt ${attempt} failed: ${lastError.message}`);
        
        if (attempt < maxRetries) {
          const waitTime = attempt * 2000; // Exponential backoff: 2s, 4s, 6s
          console.log(`Waiting ${waitTime}ms before retry...`);
          await this.page.waitForTimeout(waitTime);
          
          // Try to clear any existing navigation state
          try {
            await this.page.evaluate(() => {
              // Clear any pending navigation
              if (window.stop) {
                window.stop();
              }
            });
          } catch (e) {
            // Ignore errors from clearing navigation state
          }
        }
      }
    }
    
    // If all retries failed, throw the last error
    throw new Error(`Failed to navigate to ${url} after ${maxRetries} attempts. Last error: ${lastError?.message}`);
  }

  async waitForElement(locator: Locator, timeout: number = 240000): Promise<void> {
    await locator.waitFor({ timeout });
  }

  async clickElement(locator: Locator, timeout: number = 240000): Promise<void> {
    await this.waitForElement(locator, timeout);
    await locator.click({ timeout });
    console.log('Element clicked successfully');
  }

  async fillInput(locator: Locator, text: string, timeout: number = 240000): Promise<void> {
    await this.waitForElement(locator, timeout);
    await locator.fill(text);
    console.log(`Input filled with: ${text}`);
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

  async searchForProduct(searchTerm: string): Promise<void> {
    await this.clickElement(this.searchInput());
    await this.fillInput(this.searchInput(), searchTerm);
    await this.clickElement(this.searchSubmitButton());
    console.log(`Searched for: ${searchTerm}`);
  }

  async selectThirdResult(): Promise<void> {
    await this.clickElement(this.searchResultsGrid().nth(2));
    console.log('Third search result selected');
  }
}