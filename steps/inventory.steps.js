const { expect } = require('@playwright/test');
const { inventorySelectors } = require('../selectors/inventoryPage');

async function addItemToCart(page, itemName) {
  await inventorySelectors.addToCartButton(page, itemName).click();
}

async function sortProducts(page, sortOption) {
  console.log(`[INVENTORY] Sorting by: ${sortOption}`);
  await inventorySelectors.sortDropdown(page).selectOption(sortOption);
}

async function goToCart(page) {
  console.log('[INVENTORY] Navigating to cart');
  await inventorySelectors.cartLink(page).click();
}

async function clickItemByName(page, itemName) {
  await page.locator('.inventory_item_name', { hasText: itemName }).click();
}

async function verifyInventoryPageLoaded(page, expectedCount = 6) {
  await expect(page).toHaveURL(/inventory/);
  const itemCount = await inventorySelectors.inventoryItem(page).count();
  expect(itemCount).toBe(expectedCount);
}

// badge disappears entirely when cart is empty
async function verifyCartBadgeCount(page, expectedCount) {
  const badge = inventorySelectors.cartBadge(page);
  if (await badge.isVisible()) {
    const count = parseInt(await badge.textContent(), 10);
    expect(count).toBe(expectedCount);
  } else {
    expect(expectedCount).toBe(0);
  }
}

async function verifyItemVisible(page, itemName) {
  const itemLink = page.locator('.inventory_item_name', { hasText: itemName });
  await expect(itemLink).toBeVisible();
}

async function verifyAllItemsHaveDescriptions(page, expectedCount = 6) {
  const descriptions = await inventorySelectors.inventoryItemDescription(page).all();
  expect(descriptions).toHaveLength(expectedCount);
  for (const desc of descriptions) {
    await expect(desc).toBeVisible();
    const text = await desc.textContent();
    expect(text.length).toBeGreaterThan(10);
  }
}

async function verifyAllItemsHavePrices(page, expectedCount = 6) {
  const prices = await inventorySelectors.inventoryItemPrice(page).allTextContents();
  expect(prices).toHaveLength(expectedCount);
  for (const price of prices) {
    expect(price).toMatch(/^\$\d+\.\d{2}$/); // format: $XX.XX
  }
}

async function verifyProductDetails(page, product) {
  const itemContainer = page.locator('.inventory_item').filter({ hasText: product.name });
  await expect(itemContainer).toBeVisible();
  await expect(itemContainer.locator('.inventory_item_name')).toHaveText(product.name);
  await expect(itemContainer.locator('.inventory_item_price')).toHaveText(product.price);
}

// gets names from page, sorts a copy, compares to verify page order matches
async function verifyItemsSortedByName(page, order = 'az') {
  const names = await inventorySelectors.inventoryItemName(page).allTextContents();
  const sortedNames = [...names].sort((a, b) =>
    order === 'az' ? a.localeCompare(b) : b.localeCompare(a)
  );
  expect(names).toEqual(sortedNames);
}

module.exports = {
  addItemToCart,
  sortProducts,
  goToCart,
  clickItemByName,
  verifyInventoryPageLoaded,
  verifyCartBadgeCount,
  verifyItemVisible,
  verifyAllItemsHaveDescriptions,
  verifyAllItemsHavePrices,
  verifyProductDetails,
  verifyItemsSortedByName,
};
