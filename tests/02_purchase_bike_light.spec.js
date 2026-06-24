import { test, expect } from '@playwright/test';
import { login, addItemToCart, goToCart, checkout } from './helpers.js';

test('Purchase Sauce Labs Bike Light', async ({ page }) => {
  await login(page);
  
  // Add bike light to cart
  await addItemToCart(page, 'Sauce Labs Bike Light');
  
  // Go to cart
  await goToCart(page);
  
  // Verify item is in cart
  await expect(page.locator('.inventory_item_name')).toContainText('Sauce Labs Bike Light');
  
  // Checkout
  await checkout(page, 'Jane', 'Smith', '54321');
  
  // Verify order completion
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
});
