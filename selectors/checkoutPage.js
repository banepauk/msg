const checkoutSelectors = {
  firstNameInput: (page) => page.locator('[data-test="firstName"]'),
  lastNameInput: (page) => page.locator('[data-test="lastName"]'),
  postalCodeInput: (page) => page.locator('[data-test="postalCode"]'),
  continueButton: (page) => page.locator('[data-test="continue"]'),
  finishButton: (page) => page.locator('[data-test="finish"]'),
  cartItem: (page) => page.locator('.cart_item'),
  summarySubtotal: (page) => page.locator('.summary_subtotal_label'),
  summaryTax: (page) => page.locator('.summary_tax_label'),
  summaryTotal: (page) => page.locator('.summary_total_label'),
  completeHeader: (page) => page.locator('.complete-header'),
};

module.exports = { checkoutSelectors };
