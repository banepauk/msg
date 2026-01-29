const { expect } = require('@playwright/test');
const { itemSelectors } = require('../selectors/itemPage');

async function addItemToCartFromDetail(page) {
  console.log('[ITEM] Adding to cart from detail page');
  await itemSelectors.addToCartButton(page).click();
}

async function verifyItemDetailPageDisplayed(page) {
  await expect(page).toHaveURL(/inventory-item/);
  await expect(itemSelectors.itemName(page)).toBeVisible();
}

async function verifyItemDetails(page, expectedName) {
  const itemName = await itemSelectors.itemName(page).textContent();
  expect(itemName).toBe(expectedName);
  const price = await itemSelectors.itemPrice(page).textContent();
  expect(price).toMatch(/\$\d+\.\d{2}/);
}

async function verifyAddToCartButtonText(page) {
  const button = itemSelectors.addToCartButton(page);
  await expect(button).toBeVisible();
  const buttonText = await button.textContent();
  expect(buttonText?.toLowerCase()).toContain('add to cart');
}

module.exports = {
  addItemToCartFromDetail,
  verifyItemDetailPageDisplayed,
  verifyItemDetails,
  verifyAddToCartButtonText,
};
