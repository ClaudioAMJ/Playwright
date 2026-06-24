import { test, expect } from '@playwright/test';

test('Debug - Simple Purchase Flow', async ({ page }) => {
  // Login
  await page.goto('https://www.saucedemo.com/');
  await page.fill('input[data-test="username"]', 'standard_user');
  await page.fill('input[data-test="password"]', 'secret_sauce');
  await page.click('input[data-test="login-button"]');
  await page.waitForURL('https://www.saucedemo.com/inventory.html');
  
  // Get all inventory items
  const items = await page.locator('data-test=inventory-item').count();
  console.log(`Found ${items} items`);
  
  // Log item names
  for (let i = 0; i < items; i++) {
    const name = await page.locator('data-test=inventory-item').nth(i).locator('[data-test="inventory-item-name"]').textContent();
    console.log(`Item ${i}: ${name}`);
  }
  
  // Try to click the first Add to cart button
  const firstButton = page.locator('data-test=inventory-item').first().locator('button:has-text("Add to cart")');
  await firstButton.click();
  
  // Go to cart
  await page.click('[data-test="shopping-cart-link"]');
  await page.waitForURL('https://www.saucedemo.com/cart.html');
  
  // Check cart contents
  const cartItems = await page.locator('[data-test="cart-item"]').count();
  console.log(`Cart has ${cartItems} items`);
  
  // Simple assertion
  await expect(page.locator('[data-test="cart-item"]')).toContainText('Backpack');
});
