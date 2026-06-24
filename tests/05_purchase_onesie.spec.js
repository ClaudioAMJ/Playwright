import { test, expect } from '@playwright/test';
import { login, addItemToCart, goToCart, checkout } from './helpers.js';

test('Purchase Sauce Labs Onesie', async ({ page }) => {
  await login(page);
  
  // Add onesie to cart
  await addItemToCart(page, 'Sauce Labs Onesie');
  
  // Go to cart
  await goToCart(page);
  
  // Verify item is in cart
  await expect(page.locator('.inventory_item_name')).toContainText('Sauce Labs Onesie');
  
  // Checkout
  await checkout(page, 'Charlie', 'Brown', '22222');
  
  // Verify order completion
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
});
