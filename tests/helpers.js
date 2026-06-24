const BASE_URL = 'https://www.saucedemo.com';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

export async function login(page) {
  await page.goto(`${BASE_URL}/`);
  await page.fill('input[data-test="username"]', USERNAME);
  await page.fill('input[data-test="password"]', PASSWORD);
  await page.click('input[data-test="login-button"]');
  await page.waitForURL(`${BASE_URL}/inventory.html`);
}

export async function addItemToCart(page, productName) {
  // Find product container by name and click the Add to Cart button
  // Get all product containers
  const productContainers = page.locator('data-test=inventory-item');
  const count = await productContainers.count();
  
  for (let i = 0; i < count; i++) {
    const container = productContainers.nth(i);
    const nameText = await container.locator('[data-test="inventory-item-name"]').textContent();
    
    if (nameText && nameText.includes(productName)) {
      await container.locator('button:has-text("Add to cart")').click();
      return;
    }
  }
  
  throw new Error(`Product "${productName}" not found`);
}

export async function goToCart(page) {
  await page.click('[data-test="shopping-cart-link"]');
  await page.waitForURL(`${BASE_URL}/cart.html`);
}

export async function checkout(page, firstName, lastName, zipCode) {
  // Click checkout button
  await page.click('[data-test="checkout"]');
  await page.waitForURL(`${BASE_URL}/checkout-step-one.html`);
  
  // Fill in checkout information
  await page.fill('[data-test="firstName"]', firstName);
  await page.fill('[data-test="lastName"]', lastName);
  await page.fill('[data-test="postalCode"]', zipCode);
  
  // Continue
  await page.click('[data-test="continue"]');
  await page.waitForURL(`${BASE_URL}/checkout-step-two.html`);
  
  // Finish the order
  await page.click('[data-test="finish"]');
  await page.waitForURL(`${BASE_URL}/checkout-complete.html`);
}

export function generateTimestamp() {
  return new Date().toISOString().replace(/[:.]/g, '-');
}
