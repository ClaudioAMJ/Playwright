import { test, expect } from '@playwright/test';
import { login, addItemToCart, goToCart, checkout } from './helpers.js';

test('Purchase Sauce Labs Fleece Jacket', async ({ page }) => {
  await login(page);
  
  // Add fleece jacket to cart
  await addItemToCart(page, 'Sauce Labs Fleece Jacket');
  
  // Go to cart
  await goToCart(page);
  
  // Verify item is in cart
  await expect(page.locator('.inventory_item_name')).toContainText('Sauce Labs Fleece Jacket');
  
  // Checkout
  await checkout(page, 'Alice', 'Williams', '11111');
  
  // Verify order completion
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
});
