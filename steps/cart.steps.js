const { expect } = require('@playwright/test');
const { cartSelectors } = require('../selectors/cartPage');

async function proceedToCheckout(page) {
  console.log('[CART] Proceeding to checkout');
  await cartSelectors.checkoutButton(page).click();
}

async function removeNthItemFromCart(page, n) {
  const cartItem = cartSelectors.cartItem(page).nth(n - 1);
  const itemName = await cartItem.locator('.inventory_item_name').textContent();
  console.log(`[CART] Removing item #${n}: ${itemName}`);
  await cartItem.locator('button[data-test^="remove-"]').click();
  return itemName;
}

async function verifyCartPageDisplayed(page) {
  await expect(page).toHaveURL(/cart/);
}

async function verifyCartItemCount(page, expectedCount) {
  const names = await cartSelectors.cartItemName(page).allTextContents();
  const itemCount = await cartSelectors.cartItem(page).count();
  expect(names).toHaveLength(expectedCount);
  expect(itemCount).toBe(expectedCount);
}

async function verifyItemInCart(page, itemName) {
  const cartItems = await cartSelectors.cartItemName(page).allTextContents();
  expect(cartItems).toContain(itemName);
}

async function verifyItemNotInCart(page, itemName) {
  const cartItems = await cartSelectors.cartItemName(page).allTextContents();
  expect(cartItems).not.toContain(itemName);
}

async function verifyAllItemsInCart(page, expectedItems) {
  const cartItems = await cartSelectors.cartItemName(page).allTextContents();
  for (const item of expectedItems) {
    expect(cartItems).toContain(item);
  }
}

async function verifyCartNotEmpty(page) {
  const cartItemCount = await cartSelectors.cartItem(page).count();
  expect(cartItemCount).toBeGreaterThan(0);
}

async function verifyCartItemsHaveDescriptions(page, expectedCount) {
  const descriptions = await cartSelectors.cartItemDescription(page).all();
  expect(descriptions).toHaveLength(expectedCount);
  for (const desc of descriptions) {
    await expect(desc).toBeVisible();
    const text = await desc.textContent();
    expect(text.length).toBeGreaterThan(10);
  }
}

async function verifyCartItemsHavePrices(page, expectedCount) {
  const prices = await cartSelectors.cartItemPrice(page).allTextContents();
  expect(prices).toHaveLength(expectedCount);
  for (const price of prices) {
    expect(price).toMatch(/^\$\d+\.\d{2}$/);
  }
}

async function verifyCartItemsHaveQuantity(page, expectedCount) {
  const quantities = await cartSelectors.cartItemQuantity(page).all();
  expect(quantities).toHaveLength(expectedCount);
  for (const qty of quantities) {
    await expect(qty).toBeVisible();
  }
}

async function verifyCartProductDetails(page, product) {
  const cartItem = page.locator('.cart_item').filter({ hasText: product.name });
  await expect(cartItem).toBeVisible();
  await expect(cartItem.locator('.inventory_item_price')).toHaveText(product.price);
}

module.exports = {
  proceedToCheckout,
  removeNthItemFromCart,
  verifyCartPageDisplayed,
  verifyCartItemCount,
  verifyItemInCart,
  verifyItemNotInCart,
  verifyAllItemsInCart,
  verifyCartNotEmpty,
  verifyCartItemsHaveDescriptions,
  verifyCartItemsHavePrices,
  verifyCartItemsHaveQuantity,
  verifyCartProductDetails,
};
