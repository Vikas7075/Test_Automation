const { test, expect } = require('@playwright/test');

test('Demo test on sample website - SauceDemo', async ({ page }) => {
  // Step 1: Go to URL
  await page.goto('https://www.saucedemo.com/');

  // Step 2: Enter username
  await page.fill('#user-name', 'standard_user');

  // Step 3: Enter password
  await page.fill('#password', 'secret_sauce');

  // Step 4: Click Login
  await page.click('#login-button');

  // Step 5: Verify successful login (Products page)
  await expect(page.locator('.title')).toHaveText('Products');

  // Step 6: Add a product to cart
  await page.click('button[id="add-to-cart-sauce-labs-backpack"]');

  // Step 7: Open Cart
  await page.click('.shopping_cart_link');

  // Step 8: Verify cart item
  await expect(page.locator('.inventory_item_name'))
    .toHaveText('Sauce Labs Backpack');

  console.log("Test completed successfully!");
});
