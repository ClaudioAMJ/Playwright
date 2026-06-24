import { test, expect } from '@playwright/test';
import { login, addItemToCart, goToCart, checkout } from './helpers.js';

test('Purchase Test.allTheThings() T-Shirt (Red)', async ({ page }) => {
  await login(page);
  
  // Add test.allthethings tshirt to cart
  await addItemToCart(page, 'Test.allTheThings()');
  
  // Go to cart
  await goToCart(page);
  
  // Verify item is in cart
  await expect(page.locator('.inventory_item_name')).toContainText('Test.allTheThings()');
  
  // Checkout
  await checkout(page, 'Diana', 'Prince', '33333');
  
  // Verify order completion
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
});
