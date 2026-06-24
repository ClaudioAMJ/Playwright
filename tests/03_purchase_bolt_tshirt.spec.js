import { test, expect } from '@playwright/test';
import { login, addItemToCart, goToCart, checkout } from './helpers.js';

test('Purchase Sauce Labs Bolt T-Shirt', async ({ page }) => {
  await login(page);
  
  // Add bolt tshirt to cart
  await addItemToCart(page, 'Sauce Labs Bolt T-Shirt');
  
  // Go to cart
  await goToCart(page);
  
  // Verify item is in cart
  await expect(page.locator('.inventory_item_name')).toContainText('Sauce Labs Bolt T-Shirt');
  
  // Checkout
  await checkout(page, 'Bob', 'Johnson', '67890');
  
  // Verify order completion
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
});
