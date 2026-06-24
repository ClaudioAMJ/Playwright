# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: debug.spec.js >> Debug - Simple Purchase Flow
- Location: tests\debug.spec.js:3:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('[data-test="cart-item"]')
Expected substring: "Backpack"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('[data-test="cart-item"]')

```

```yaml
- button "Open Menu"
- img "Open Menu"
- text: Swag Labs 1 Your Cart QTY Description 1
- link "Sauce Labs Backpack":
  - /url: "#"
- text: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection. $29.99
- button "Remove"
- button "Go back Continue Shopping":
  - img "Go back"
  - text: Continue Shopping
- button "Checkout"
- contentinfo:
  - list:
    - listitem:
      - link "Twitter":
        - /url: https://twitter.com/saucelabs
    - listitem:
      - link "Facebook":
        - /url: https://www.facebook.com/saucelabs
    - listitem:
      - link "LinkedIn":
        - /url: https://www.linkedin.com/company/sauce-labs/
  - text: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('Debug - Simple Purchase Flow', async ({ page }) => {
  4  |   // Login
  5  |   await page.goto('https://www.saucedemo.com/');
  6  |   await page.fill('input[data-test="username"]', 'standard_user');
  7  |   await page.fill('input[data-test="password"]', 'secret_sauce');
  8  |   await page.click('input[data-test="login-button"]');
  9  |   await page.waitForURL('https://www.saucedemo.com/inventory.html');
  10 |   
  11 |   // Get all inventory items
  12 |   const items = await page.locator('data-test=inventory-item').count();
  13 |   console.log(`Found ${items} items`);
  14 |   
  15 |   // Log item names
  16 |   for (let i = 0; i < items; i++) {
  17 |     const name = await page.locator('data-test=inventory-item').nth(i).locator('[data-test="inventory-item-name"]').textContent();
  18 |     console.log(`Item ${i}: ${name}`);
  19 |   }
  20 |   
  21 |   // Try to click the first Add to cart button
  22 |   const firstButton = page.locator('data-test=inventory-item').first().locator('button:has-text("Add to cart")');
  23 |   await firstButton.click();
  24 |   
  25 |   // Go to cart
  26 |   await page.click('[data-test="shopping-cart-link"]');
  27 |   await page.waitForURL('https://www.saucedemo.com/cart.html');
  28 |   
  29 |   // Check cart contents
  30 |   const cartItems = await page.locator('[data-test="cart-item"]').count();
  31 |   console.log(`Cart has ${cartItems} items`);
  32 |   
  33 |   // Simple assertion
> 34 |   await expect(page.locator('[data-test="cart-item"]')).toContainText('Backpack');
     |                                                         ^ Error: expect(locator).toContainText(expected) failed
  35 | });
  36 | 
```