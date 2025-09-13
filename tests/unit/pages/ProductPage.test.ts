import { ProductPage } from '../../../pages/ProductPage';
import { Page, Locator } from '@playwright/test';

// Mock Playwright
jest.mock('@playwright/test', () => ({
  Page: jest.fn(),
  Locator: jest.fn(),
}));

describe('ProductPage', () => {
  let productPage: ProductPage;
  let mockPage: jest.Mocked<Page>;
  let mockLocator: jest.Mocked<Locator>;

  beforeEach(() => {
    mockLocator = {
      waitFor: jest.fn().mockResolvedValue(undefined),
      click: jest.fn().mockResolvedValue(undefined),
      textContent: jest.fn().mockResolvedValue('$299.99'),
      getByLabel: jest.fn().mockReturnThis(),
      getByTestId: jest.fn().mockReturnThis(),
      first: jest.fn().mockReturnThis(),
    } as any;

    mockPage = {
      getByTestId: jest.fn().mockReturnValue(mockLocator),
      getByLabel: jest.fn().mockReturnValue(mockLocator),
      locator: jest.fn().mockReturnValue(mockLocator),
      getByRole: jest.fn().mockReturnValue({
        filter: jest.fn().mockReturnValue({
          getByLabel: jest.fn().mockReturnValue(mockLocator)
        })
      }),
    } as any;

    productPage = new ProductPage(mockPage);
  });

  describe('waitForElement', () => {
    it('should wait for element with default timeout', async () => {
      await productPage.waitForElement(mockLocator);
      
      expect(mockLocator.waitFor).toHaveBeenCalledWith({ timeout: 240000 });
    });

    it('should wait for element with custom timeout', async () => {
      await productPage.waitForElement(mockLocator, 5000);
      
      expect(mockLocator.waitFor).toHaveBeenCalledWith({ timeout: 5000 });
    });
  });

  describe('clickElement', () => {
    it('should click element after waiting', async () => {
      await productPage.clickElement(mockLocator);
      
      expect(mockLocator.waitFor).toHaveBeenCalledWith({ timeout: 240000 });
      expect(mockLocator.click).toHaveBeenCalledWith({ timeout: 240000 });
    });

    it('should click element with custom timeout', async () => {
      await productPage.clickElement(mockLocator, 10000);
      
      expect(mockLocator.waitFor).toHaveBeenCalledWith({ timeout: 10000 });
      expect(mockLocator.click).toHaveBeenCalledWith({ timeout: 10000 });
    });
  });

  describe('getText', () => {
    it('should get text content from element', async () => {
      const text = await productPage.getText(mockLocator);
      
      expect(mockLocator.waitFor).toHaveBeenCalledWith({ timeout: 240000 });
      expect(mockLocator.textContent).toHaveBeenCalled();
      expect(text).toBe('$299.99');
    });

    it('should return empty string when textContent is null', async () => {
      mockLocator.textContent.mockResolvedValue(null);
      
      const text = await productPage.getText(mockLocator);
      
      expect(text).toBe('');
    });
  });

  describe('selectDefaultOption', () => {
    it('should select the default option', async () => {
      await productPage.selectDefaultOption();
      
      expect(mockPage.locator).toHaveBeenCalledWith('div[data-status="default"]');
      expect(mockLocator.click).toHaveBeenCalled();
    });
  });

  describe('getProductPrice', () => {
    it('should return the product price', async () => {
      const price = await productPage.getProductPrice();
      
      expect(mockPage.getByTestId).toHaveBeenCalledWith('produt-detail-container');
      expect(mockLocator.getByLabel).toHaveBeenCalledWith('$');
      expect(price).toBe('$299.99');
    });
  });

  describe('addToCart', () => {
    it('should add item to cart and return modal price', async () => {
      const modalPrice = await productPage.addToCart();
      
      expect(mockLocator.getByTestId).toHaveBeenCalledWith('pdc-btn-addtocart');
      expect(mockPage.locator).toHaveBeenCalledWith('.modalContainer_modal-body__jiOSN');
      expect(mockPage.getByTestId).toHaveBeenCalledWith('pdc-add-to-cart-modal-btn-viewcart');
      expect(modalPrice).toBe('$299.99');
    });

    it('should handle add to cart flow with proper element interactions', async () => {
      // Mock the modal price element
      const mockModalPriceLocator = {
        waitFor: jest.fn().mockResolvedValue(undefined),
        textContent: jest.fn().mockResolvedValue('$299.99'),
      } as any;

      const mockFilteredElement = {
        getByLabel: jest.fn().mockReturnValue(mockModalPriceLocator)
      };

      mockPage.getByRole.mockReturnValue({
        filter: jest.fn().mockReturnValue(mockFilteredElement)
      } as any);

      const modalPrice = await productPage.addToCart();
      
      expect(modalPrice).toBe('$299.99');
    });
  });
});
