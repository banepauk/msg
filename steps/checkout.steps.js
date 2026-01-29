const { expect } = require('@playwright/test');
const { checkoutSelectors } = require('../selectors/checkoutPage');

async function fillCheckoutInfo(page, { firstName, lastName, postalCode }) {
  await checkoutSelectors.firstNameInput(page).fill(firstName);
  await checkoutSelectors.lastNameInput(page).fill(lastName);
  await checkoutSelectors.postalCodeInput(page).fill(postalCode);
}

async function continueCheckout(page) {
  await checkoutSelectors.continueButton(page).click();
}

async function finishCheckout(page) {
  console.log('[CHECKOUT] Finishing purchase');
  await checkoutSelectors.finishButton(page).click();
}

async function verifyCheckoutStepOneDisplayed(page) {
  await expect(page).toHaveURL(/checkout-step-one/);
  await expect(checkoutSelectors.firstNameInput(page)).toBeVisible();
  await expect(checkoutSelectors.lastNameInput(page)).toBeVisible();
  await expect(checkoutSelectors.postalCodeInput(page)).toBeVisible();
}

async function verifyCheckoutFormFilled(page, { firstName, lastName, postalCode }) {
  await expect(checkoutSelectors.firstNameInput(page)).toHaveValue(firstName);
  await expect(checkoutSelectors.lastNameInput(page)).toHaveValue(lastName);
  await expect(checkoutSelectors.postalCodeInput(page)).toHaveValue(postalCode);
}

async function verifyCheckoutCompleteDisplayed(page) {
  await expect(page).toHaveURL(/checkout-complete/);
}

async function verifyOrderConfirmation(page) {
  const header = checkoutSelectors.completeHeader(page);
  await expect(header).toBeVisible();
  await expect(header).toHaveText('Thank you for your order!');
  console.log('[CHECKOUT] Order confirmed');
}

async function verifyCompleteCheckoutOverview(page, itemCount, expectedInfo) {
  await expect(page).toHaveURL(/checkout-step-two/);

  const items = await checkoutSelectors.cartItem(page).count();
  expect(items).toBe(itemCount);

  const paymentValue = page.locator('.summary_value_label').first();
  await expect(paymentValue).toContainText(expectedInfo.paymentInfo);

  const shippingValue = page.locator('.summary_value_label').nth(1);
  await expect(shippingValue).toContainText(expectedInfo.shippingInfo);

  const subtotal = await checkoutSelectors.summarySubtotal(page).textContent();
  const tax = await checkoutSelectors.summaryTax(page).textContent();
  const total = await checkoutSelectors.summaryTotal(page).textContent();
  expect(subtotal).toMatch(/\$\d+\.\d{2}/);
  expect(tax).toMatch(/\$\d+\.\d{2}/);
  expect(total).toMatch(/\$\d+\.\d{2}/);
}

async function verifyCheckoutProductDetails(page, product) {
  const checkoutItem = page.locator('.cart_item').filter({ hasText: product.name });
  await expect(checkoutItem).toBeVisible();
  await expect(checkoutItem.locator('.inventory_item_price')).toHaveText(product.price);
}

module.exports = {
  fillCheckoutInfo,
  continueCheckout,
  finishCheckout,
  verifyCheckoutStepOneDisplayed,
  verifyCheckoutFormFilled,
  verifyCheckoutCompleteDisplayed,
  verifyOrderConfirmation,
  verifyCompleteCheckoutOverview,
  verifyCheckoutProductDetails,
};
