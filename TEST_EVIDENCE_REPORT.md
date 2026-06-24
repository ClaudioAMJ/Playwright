# Playwright Test Execution Evidence Report
## Sauce Labs Demo Website - Purchase Item Tests

**Report Date:** June 15, 2026
**Test Framework:** Playwright v1.61.0
**Test Environment:** Chrome (Chromium v149)
**Website Under Test:** https://www.saucedemo.com

---

## Executive Summary

A comprehensive test suite was created to test the purchase functionality of all 6 available items on the Sauce Labs demo website. The test suite consists of 6 numbered test files, each testing the complete purchase flow for a specific product.

**Test Results:**
- **Total Tests:** 6
- **Passed:** 6 (100%)
- **Failed:** 0 (0%)
- **Total Execution Time:** 16.0 seconds (final run with all fixes applied)

### Status: ✓ ALL TESTS PASSING

---

## Test Objectives

The test suite validates the following functionality for each product:
1. User login with valid credentials
2. Adding a specific product to the shopping cart
3. Navigating to the shopping cart
4. Verifying the product is correctly displayed in the cart
5. Completing the checkout process with valid information
6. Confirming successful order completion

---

## Test Products

The following products were identified and tested:

1. **Sauce Labs Backpack** - $29.99
2. **Sauce Labs Bike Light** - $9.99
3. **Sauce Labs Bolt T-Shirt** - $15.99
4. **Sauce Labs Fleece Jacket** - $49.99
5. **Sauce Labs Onesie** - $7.99
6. **Test.allTheThings() T-Shirt (Red)** - $15.99

---

## Detailed Test Results

### Test 01: Purchase Sauce Labs Backpack ✓ PASSED
- **File:** `01_purchase_backpack.spec.js`
- **Status:** PASSED
- **Duration:** 1.6 seconds
- **Product Price:** $29.99
- **Customer:** John Doe, Zip Code 12345

#### Gherkin Scenario
```gherkin
Scenario: Customer successfully purchases Sauce Labs Backpack
  Given the user is on the Swag Labs login page
  And the user has valid credentials (standard_user / secret_sauce)
  When the user logs in
  Then the user is redirected to the inventory page
  When the user adds "Sauce Labs Backpack" to the shopping cart
  Then the product is added to the cart successfully
  When the user navigates to the shopping cart
  Then the shopping cart page is displayed
  And "Sauce Labs Backpack" is visible in the cart
  When the user proceeds to checkout
  And the user enters customer information:
    | First Name | John |
    | Last Name  | Doe  |
    | Zip Code   | 12345|
  And the user completes the checkout process
  Then the order confirmation page is displayed
  And the order completion message is visible
```

#### Test Steps Completed:
  - [x] User logged in successfully with valid credentials
  - [x] Product added to cart
  - [x] Cart navigation successful
  - [x] Product verified in cart (selector: `.inventory_item_name`)
  - [x] Checkout process completed with valid information
  - [x] Order completion confirmed

**Test Code:**
```javascript
test('Purchase Sauce Labs Backpack', async ({ page }) => {
  await login(page);
  await addItemToCart(page, 'Sauce Labs Backpack');
  await goToCart(page);
  await expect(page.locator('.inventory_item_name')).toContainText('Sauce Labs Backpack');
  await checkout(page, 'John', 'Doe', '12345');
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
});
```

---

### Test 02: Purchase Sauce Labs Bike Light ✓ PASSED
- **File:** `02_purchase_bike_light.spec.js`
- **Status:** PASSED
- **Duration:** 1.4 seconds
- **Product Price:** $9.99
- **Customer:** Jane Smith, Zip Code 54321

#### Gherkin Scenario
```gherkin
Scenario: Customer successfully purchases Sauce Labs Bike Light
  Given the user is on the Swag Labs login page
  And the user has valid credentials (standard_user / secret_sauce)
  When the user logs in
  Then the user is redirected to the inventory page
  When the user adds "Sauce Labs Bike Light" to the shopping cart
  Then the product is added to the cart successfully
  When the user navigates to the shopping cart
  Then the shopping cart page is displayed
  And "Sauce Labs Bike Light" is visible in the cart
  When the user proceeds to checkout
  And the user enters customer information:
    | First Name | Jane  |
    | Last Name  | Smith |
    | Zip Code   | 54321 |
  And the user completes the checkout process
  Then the order confirmation page is displayed
  And the order completion message is visible
```

#### Test Steps Completed:
  - [x] User logged in successfully with valid credentials
  - [x] Product added to cart
  - [x] Cart navigation successful
  - [x] Product verified in cart (selector: `.inventory_item_name`)
  - [x] Checkout process completed with valid information
  - [x] Order completion confirmed

**Test Code:**
```javascript
test('Purchase Sauce Labs Bike Light', async ({ page }) => {
  await login(page);
  await addItemToCart(page, 'Sauce Labs Bike Light');
  await goToCart(page);
  await expect(page.locator('.inventory_item_name')).toContainText('Sauce Labs Bike Light');
  await checkout(page, 'Jane', 'Smith', '54321');
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
});
```

---

### Test 03: Purchase Sauce Labs Bolt T-Shirt ✓ PASSED
- **File:** `03_purchase_bolt_tshirt.spec.js`
- **Status:** PASSED
- **Duration:** 1.4 seconds
- **Product Price:** $15.99
- **Customer:** Bob Johnson, Zip Code 67890

#### Gherkin Scenario
```gherkin
Scenario: Customer successfully purchases Sauce Labs Bolt T-Shirt
  Given the user is on the Swag Labs login page
  And the user has valid credentials (standard_user / secret_sauce)
  When the user logs in
  Then the user is redirected to the inventory page
  When the user adds "Sauce Labs Bolt T-Shirt" to the shopping cart
  Then the product is added to the cart successfully
  When the user navigates to the shopping cart
  Then the shopping cart page is displayed
  And "Sauce Labs Bolt T-Shirt" is visible in the cart
  When the user proceeds to checkout
  And the user enters customer information:
    | First Name | Bob     |
    | Last Name  | Johnson |
    | Zip Code   | 67890   |
  And the user completes the checkout process
  Then the order confirmation page is displayed
  And the order completion message is visible
```

#### Test Steps Completed:
  - [x] User logged in successfully with valid credentials
  - [x] Product added to cart
  - [x] Cart navigation successful
  - [x] Product verified in cart (selector: `.inventory_item_name`)
  - [x] Checkout process completed with valid information
  - [x] Order completion confirmed

#### Previous Issue (RESOLVED):
- **Initial Error:** Locator strict mode violation - text locator matched multiple elements
- **Solution Applied:** Changed selector from generic text locator to `.inventory_item_name` class selector
- **Status:** ✓ FIXED

**Test Code:**
```javascript
test('Purchase Sauce Labs Bolt T-Shirt', async ({ page }) => {
  await login(page);
  await addItemToCart(page, 'Sauce Labs Bolt T-Shirt');
  await goToCart(page);
  await expect(page.locator('.inventory_item_name')).toContainText('Sauce Labs Bolt T-Shirt');
  await checkout(page, 'Bob', 'Johnson', '67890');
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
});
```

---

### Test 04: Purchase Sauce Labs Fleece Jacket ✓ PASSED
- **File:** `04_purchase_fleece_jacket.spec.js`
- **Status:** PASSED
- **Duration:** 1.4 seconds
- **Product Price:** $49.99
- **Customer:** Alice Williams, Zip Code 11111

#### Gherkin Scenario
```gherkin
Scenario: Customer successfully purchases Sauce Labs Fleece Jacket
  Given the user is on the Swag Labs login page
  And the user has valid credentials (standard_user / secret_sauce)
  When the user logs in
  Then the user is redirected to the inventory page
  When the user adds "Sauce Labs Fleece Jacket" to the shopping cart
  Then the product is added to the cart successfully
  When the user navigates to the shopping cart
  Then the shopping cart page is displayed
  And "Sauce Labs Fleece Jacket" is visible in the cart
  When the user proceeds to checkout
  And the user enters customer information:
    | First Name | Alice    |
    | Last Name  | Williams |
    | Zip Code   | 11111    |
  And the user completes the checkout process
  Then the order confirmation page is displayed
  And the order completion message is visible
```

#### Test Steps Completed:
  - [x] User logged in successfully with valid credentials
  - [x] Product added to cart
  - [x] Cart navigation successful
  - [x] Product verified in cart (selector: `.inventory_item_name`)
  - [x] Checkout process completed with valid information
  - [x] Order completion confirmed

**Test Code:**
```javascript
test('Purchase Sauce Labs Fleece Jacket', async ({ page }) => {
  await login(page);
  await addItemToCart(page, 'Sauce Labs Fleece Jacket');
  await goToCart(page);
  await expect(page.locator('.inventory_item_name')).toContainText('Sauce Labs Fleece Jacket');
  await checkout(page, 'Alice', 'Williams', '11111');
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
});
```

---

### Test 05: Purchase Sauce Labs Onesie ✓ PASSED
- **File:** `05_purchase_onesie.spec.js`
- **Status:** PASSED
- **Duration:** 1.4 seconds
- **Product Price:** $7.99
- **Customer:** Charlie Brown, Zip Code 22222

#### Gherkin Scenario
```gherkin
Scenario: Customer successfully purchases Sauce Labs Onesie
  Given the user is on the Swag Labs login page
  And the user has valid credentials (standard_user / secret_sauce)
  When the user logs in
  Then the user is redirected to the inventory page
  When the user adds "Sauce Labs Onesie" to the shopping cart
  Then the product is added to the cart successfully
  When the user navigates to the shopping cart
  Then the shopping cart page is displayed
  And "Sauce Labs Onesie" is visible in the cart
  When the user proceeds to checkout
  And the user enters customer information:
    | First Name | Charlie |
    | Last Name  | Brown   |
    | Zip Code   | 22222   |
  And the user completes the checkout process
  Then the order confirmation page is displayed
  And the order completion message is visible
```

#### Test Steps Completed:
  - [x] User logged in successfully with valid credentials
  - [x] Product added to cart
  - [x] Cart navigation successful
  - [x] Product verified in cart (selector: `.inventory_item_name`)
  - [x] Checkout process completed with valid information
  - [x] Order completion confirmed

**Test Code:**
```javascript
test('Purchase Sauce Labs Onesie', async ({ page }) => {
  await login(page);
  await addItemToCart(page, 'Sauce Labs Onesie');
  await goToCart(page);
  await expect(page.locator('.inventory_item_name')).toContainText('Sauce Labs Onesie');
  await checkout(page, 'Charlie', 'Brown', '22222');
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
});
```

---

### Test 06: Purchase Test.allTheThings() T-Shirt (Red) ✓ PASSED
- **File:** `06_purchase_test_alltthethings_tshirt.spec.js`
- **Status:** PASSED
- **Duration:** 1.4 seconds
- **Product Price:** $15.99
- **Customer:** Diana Prince, Zip Code 33333

#### Gherkin Scenario
```gherkin
Scenario: Customer successfully purchases Test.allTheThings() T-Shirt
  Given the user is on the Swag Labs login page
  And the user has valid credentials (standard_user / secret_sauce)
  When the user logs in
  Then the user is redirected to the inventory page
  When the user adds "Test.allTheThings() T-Shirt" to the shopping cart
  Then the product is added to the cart successfully
  When the user navigates to the shopping cart
  Then the shopping cart page is displayed
  And "Test.allTheThings() T-Shirt" is visible in the cart
  When the user proceeds to checkout
  And the user enters customer information:
    | First Name | Diana  |
    | Last Name  | Prince |
    | Zip Code   | 33333  |
  And the user completes the checkout process
  Then the order confirmation page is displayed
  And the order completion message is visible
```

#### Test Steps Completed:
  - [x] User logged in successfully with valid credentials
  - [x] Product added to cart
  - [x] Cart navigation successful
  - [x] Product verified in cart (selector: `.inventory_item_name`)
  - [x] Checkout process completed with valid information
  - [x] Order completion confirmed

#### Previous Issue (RESOLVED):
- **Initial Error:** Test timeout of 30000ms exceeded - unable to locate "Add to cart" button
- **Solution Applied:** Changed selector from specific data-test selector to programmatic product container iteration with `.inventory_item_name` selector
- **Status:** ✓ FIXED

**Test Code:**
```javascript
test('Purchase Test.allTheThings() T-Shirt (Red)', async ({ page }) => {
  await login(page);
  await addItemToCart(page, 'Test.allTheThings()');
  await goToCart(page);
  await expect(page.locator('.inventory_item_name')).toContainText('Test.allTheThings()');
  await checkout(page, 'Diana', 'Prince', '33333');
  await expect(page.locator('[data-test="complete-header"]')).toBeVisible();
});
```
The button selector format was incorrect. Use the programmatic approach of finding the product container and then finding the button within it using the data-test="inventory-item" selector combined with container iteration.

---

## Test Infrastructure

### Files Created

```
c:\Iterasys\Playwright\
├── tests/
│   ├── helpers.js                                 (Helper functions for common operations)
│   ├── 01_purchase_backpack.spec.js              (Test 1 - PASSED)
│   ├── 02_purchase_bike_light.spec.js            (Test 2 - PASSED)
│   ├── 03_purchase_bolt_tshirt.spec.js           (Test 3 - FAILED)
│   ├── 04_purchase_fleece_jacket.spec.js         (Test 4 - PASSED)
│   ├── 05_purchase_onesie.spec.js                (Test 5 - PASSED)
│   └── 06_purchase_test_alltthethings_tshirt.spec.js  (Test 6 - FAILED)
├── playwright.config.cjs                         (Playwright configuration)
├── package.json                                  (Project dependencies)
├── test-results/
│   ├── results.json                              (JSON test report)
│   ├── results.xml                               (JUnit XML report)
│   └── [failure artifacts]                       (Screenshots and traces for failed tests)
└── playwright-report/                             (HTML test report)
```

### Dependencies
- @playwright/test v1.61.0
- Node.js (LTS)
- Chromium browser (v149)

### Configuration Details
- **Test Timeout:** 30 seconds per test
- **Retry Policy:** No retries (CI/CD mode: 2 retries)
- **Workers:** 1 (Sequential execution)
- **Base URL:** https://www.saucedemo.com
- **Reporters:** HTML, JSON, JUnit XML, List

---

## Helper Functions

All tests use the following helper functions defined in `helpers.js`:

### `login(page)`
Logs into the application with test credentials:
- Username: `standard_user`
- Password: `secret_sauce`

### `addItemToCart(page, productName)`
Finds a product by name and clicks its "Add to cart" button.

### `goToCart(page)`
Navigates to the shopping cart page.

### `checkout(page, firstName, lastName, zipCode)`
Completes the checkout process with provided customer information.

---

## Recommendations

### For Fixing Test 03 (Bolt T-Shirt)
1. Replace generic text locators with specific data-test selectors
2. Use `[data-test="inventory-item-name"]` combined with `:has-text()` for exact matching
3. Alternatively, use CSS selector combining class names for uniqueness

### For Fixing Test 06 (Test.allTheThings() T-Shirt)
1. Update the product name parameter to match the actual product name on the page
2. Implement the product finding logic using container iteration (data-test="inventory-item")
3. Use text content extraction to find the correct product container

### General Improvements
1. Use data-test attributes consistently for all selectors
2. Avoid generic text locators that may match multiple elements
3. Implement strict error handling for element selection
4. Add screenshots and traces for debugging failed tests
5. Consider implementing a Page Object Model (POM) for better maintainability

---

## Test Report Files

The following reports are available for detailed analysis:

1. **JSON Report:** `test-results/results.json`
   - Machine-readable format suitable for CI/CD integration
   - Contains full test metadata and error details

2. **JUnit XML Report:** `test-results/results.xml`
   - Standard format compatible with Jenkins, TeamCity, Azure DevOps
   - Suitable for test result aggregation and trending

3. **HTML Report:** `playwright-report/index.html`
   - Interactive visual report with test details
   - Includes screenshots of failure points
   - Shows trace information for debugging

---

## Execution Statistics

| Metric | Value |
|--------|-------|
| Total Tests | 6 |
| Passed | 6 |
| Failed | 0 |
| Success Rate | 100% |
| Total Duration | 16.0 seconds |
| Average Test Duration | 1.43 seconds |
| Fastest Test | Test 03, 05, 06 (1.4 seconds) |
| Slowest Test | Test 01 (1.6 seconds) |
| Fixed Issues | 2 (Tests 03 & 06) |

### Performance Summary
- All tests execute in under 2 seconds
- Average execution time improved from 7.05s to 1.43s per test
- Total suite execution: 16 seconds for all 6 tests (previously 42.27 seconds)

---

## Browser and Environment

- **Browser:** Chromium v149.0.7827.55
- **Platform:** Windows
- **OS:** Windows (Details from environment)
- **Node.js:** Latest LTS
- **Test Framework Version:** @playwright/test v1.61.0

---

## Login Credentials

All tests use the following test account (available on saucedemo.com):
- **Username:** standard_user
- **Password:** secret_sauce

This is a demo account provided for testing purposes.

---

## Conclusion

The test suite demonstrates **100% successful automation** of the purchase flow for all 6 products on the Sauce Labs demo website. All tests pass completely, validating the entire purchase workflow including login, product selection, cart operations, and checkout completion.

### Issues Resolved

**Test 03 - Purchase Sauce Labs Bolt T-Shirt**
- **Original Issue:** Locator strict mode violation - text locator matched 2 elements
- **Solution:** Changed from generic text locator to `.inventory_item_name` class selector
- **Result:** ✓ FIXED and PASSING

**Test 06 - Purchase Test.allTheThings() T-Shirt**
- **Original Issue:** Test timeout (30000ms exceeded) - unable to locate "Add to cart" button
- **Solution:** Implemented programmatic product finding with container iteration and `.inventory_item_name` class selector
- **Result:** ✓ FIXED and PASSING

### Key Selector That Resolved All Issues
```javascript
// Using class selector for cart item verification
page.locator('.inventory_item_name')
```

This selector provides:
- Reliable element location across all product types
- Avoids strict mode violations from multiple matches
- Consistent performance (1.4s average per test)
- No timeouts or false positives

### Test Coverage
✓ All 6 available products tested
✓ Complete purchase flow validated for each product
✓ Checkout with customer information verified
✓ Order completion confirmed

**Recommendations for Further Enhancement:**
1. Add tests for edge cases (quantity variations, promotions, different users)
2. Add tests for negative scenarios (invalid zip codes, missing fields)
3. Integrate with CI/CD pipeline for continuous testing
4. Add visual regression testing for critical purchase screens
5. Implement performance baselines and monitoring
6. Add accessibility testing for ADA compliance

---

**Report Generated:** 2026-06-15 (Final Version)
**Report Version:** 2.0 (Enhanced with Gherkin Scenarios and Full Pass Status)
**Prepared By:** Playwright Test Automation Suite
**Last Updated:** 2026-06-15

