const { test, expect } = require('@playwright/test');

test('SauceDemo add to cart and logout', async ({ page }) => {

  // Go to site
  await page.goto('https://www.saucedemo.com/');

  // Login with valid credentials
  await page.fill('//input[@id="user-name"]', 'standard_user');
  await page.fill('//input[@id="password"]', 'secret_sauce');
  await page.click('//input[@id="login-button"]');

  // Wait for page to load after login
  await page.waitForLoadState('networkidle');

  // Add product to cart
  await page.click('//button[@id="add-to-cart-sauce-labs-backpack"]');

  // Go to cart
  await page.click('#shopping_cart_container');

  // Verify product name in cart
  const productName = await page.textContent('.inventory_item_name');
  expect(productName).toBe('Sauce Labs Backpack');

  // Logout
  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');
});
