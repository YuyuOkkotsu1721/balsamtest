import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { Assertions } from '../utils/Assertions';
import { Logger } from '../utils/Logger';
import { TestConfig } from '../config/testConfig';

test.describe('Balsam Hill E2E Test Suite', () => {
  let homePage: HomePage;
  let productPage: ProductPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    
    Logger.log('Starting test execution');
  });

  test('Complete E2E Shopping Flow - Christmas Tree', async ({ page }) => {
    // Allure test metadata
    await allure.owner('Matthew Charles Abenion');
    await allure.feature('E2E Shopping Flow');
    await allure.story('Christmas Tree Purchase Journey');
    await allure.severity('critical');
    await allure.tags('e2e', 'shopping', 'christmas-tree');

    // Step 1: Navigate to Balsam Hill website
    await allure.step('Navigate to Balsam Hill website', async () => {
      await homePage.navigateTo(TestConfig.baseUrl);
      Logger.log('✓ Step 1: Navigated to Balsam Hill website');
    });

    // Step 2: Search for 'Christmas Tree'
    await allure.step('Search for Christmas Tree', async () => {
      await homePage.searchForProduct(TestConfig.searchTerm);
      Logger.log('✓ Step 2: Searched for Christmas Tree');
    });

    // Step 3: Select the third result
    await allure.step('Select third search result', async () => {
      await homePage.selectThirdResult();
      Logger.log('✓ Step 3: Selected third search result');
    });

    // Step 4: Choose any available customization options
    await allure.step('Select customization options', async () => {
      await productPage.selectDefaultOption();
      Logger.log('✓ Step 4: Selected default customization option');
    });

    // Step 5: Get price from product page
    let productPrice: string;
    await allure.step('Get product price', async () => {
      productPrice = await productPage.getProductPrice();
      Logger.log(`✓ Step 5: Retrieved product price: ${productPrice}`);
      await allure.parameter('Product Price', productPrice);
    });

    // Step 6: Add to cart and get modal price
    let modalPrice: string;
    await allure.step('Add item to cart', async () => {
      modalPrice = await productPage.addToCart();
      Logger.log('✓ Step 6: Added item to cart');
      await allure.parameter('Modal Price', modalPrice);
    });

    // Step 7: Validate prices match between product page and modal
    await allure.step('Validate price consistency - Product vs Modal', async () => {
      await Assertions.validatePriceMatch(productPrice, modalPrice, 'Product vs Modal');
    });

    // Step 8: Validate cart icon shows number 1
    await allure.step('Validate cart count', async () => {
      await Assertions.validateCartCount(page, 1);
      Logger.log('✓ Step 7: Validated cart count shows 1 item');
    });

    // Step 9: Click View Cart
    await allure.step('Navigate to cart page', async () => {
      await cartPage.clickCartLink();
      Logger.log('✓ Step 8: Clicked View Cart');
    });

    // Step 10: Get cart price and validate it matches
    await allure.step('Validate price consistency - Product vs Cart', async () => {
      const cartPrice = await cartPage.getCartPrice();
      await Assertions.validatePriceMatch(productPrice, cartPrice, 'Product vs Cart');
      Logger.log('✓ Step 9: Validated price consistency across all pages');
      await allure.parameter('Cart Price', cartPrice);
    });

    // Step 11: Remove item from cart
    let removalConfirmation: string;
    await allure.step('Remove item from cart', async () => {
      removalConfirmation = await cartPage.removeItem();
      Logger.log('✓ Step 10: Removed item from cart');
      await allure.parameter('Removal Confirmation', removalConfirmation);
    });

    // Step 12: Validate removal confirmation dialog
    await allure.step('Validate removal confirmation', async () => {
      await Assertions.validateRemovalConfirmation(removalConfirmation, 'Christmas Tree');
      Logger.log('✓ Step 11: Validated removal confirmation dialog');
    });

    Logger.log('🎉 All test steps completed successfully!');
  });
});