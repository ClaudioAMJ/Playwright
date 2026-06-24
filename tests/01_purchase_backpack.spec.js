import { test, expect } from '@playwright/test';
import { login, addItemToCart, goToCart, checkout } from './helpers.js';

test('Purchase Sauce Labs Backpack', async ({ page }) => {
  await login(page);
  
  // Add backpack to cart
  await addItemToCart(page, 'Sauce Labs Backpack');
  
  // Go to cart
  await goToCart(page);
  
  // Verify item is in cart
  await expect(page.locator('.inventory_item_name')).toContainText('Sauce Labs Backpack');
  
  // Checkout
  await checkout(page, 'John', 'Doe', '12345');
  
  // Verify order completion
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
});
