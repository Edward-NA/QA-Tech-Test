const { test, expect } = require('@playwright/test');

const USERNAME = process.env.SAUCE_USERNAME || 'standard_user';
const PASSWORD = process.env.SAUCE_PASSWORD || 'secret_sauce';

test.describe('Checkout flow', () => {
  test('login, add product, verify cart, and proceed to checkout', async ({ page }) => {
    // 1. Login
    await page.goto('/');
    await page.locator('[data-test="username"]').fill(USERNAME);
    await page.locator('[data-test="password"]').fill(PASSWORD);
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/inventory\.html/);

    // 2. Add the first product and record its details
    const firstItem = page.locator('[data-test="inventory-item"]').first();
    const itemName = await firstItem.locator('[data-test="inventory-item-name"]').innerText();
    const itemPrice = await firstItem.locator('[data-test="inventory-item-price"]').innerText();
    await firstItem.locator('button[data-test^="add-to-cart"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

    // 3. Open the cart and verify its contents
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);
    const cartItems = page.locator('.cart_item');
    await expect(cartItems).toHaveCount(1);
    await expect(cartItems.first().locator('[data-test="inventory-item-name"]')).toHaveText(itemName);
    await expect(cartItems.first().locator('[data-test="inventory-item-price"]')).toHaveText(itemPrice);
    await expect(cartItems.first().locator('[data-test="item-quantity"]')).toHaveText('1');

    // 4. Proceed to checkout
    await page.locator('[data-test="checkout"]').click();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information');
  });
});