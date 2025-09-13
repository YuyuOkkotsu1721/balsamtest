import { Page, Locator } from '@playwright/test';

export class ProductPage {
  protected page: Page;
  private productContainer = () => this.page.getByTestId('produt-detail-container');
  private priceElement = () => this.productContainer().getByLabel('$');
  private addToCartButton = () => this.productContainer().getByTestId('pdc-btn-addtocart');
  private defaultOption = () => this.page.locator('div[data-status="default"]').first();
  private addToCartModal = () => this.page.locator('.modalContainer_modal-body__jiOSN');
  private viewCartButton = () => this.page.getByTestId('pdc-add-to-cart-modal-btn-viewcart');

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

  async selectDefaultOption(): Promise<void> {
    await this.clickElement(this.defaultOption());
    console.log('Default option selected');
  }

  async getProductPrice(): Promise<string> {
    const price = await this.getText(this.priceElement());
    console.log(`Product price: ${price}`);
    return price;
  }

  async addToCart(): Promise<string> {
    await this.clickElement(this.addToCartButton());
    await this.waitForElement(this.addToCartModal());
    
    // Get price from modal
    const modalPrice = await this.getText(this.page.getByRole('dialog').filter({ hasText: /.*/ }).getByLabel('$'));
    console.log(`Modal price: ${modalPrice}`);
    
    await this.clickElement(this.viewCartButton());
    console.log('Item added to cart');
    
    return modalPrice;
  }
}