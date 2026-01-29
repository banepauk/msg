const itemSelectors = {
  itemName: (page) => page.locator('.inventory_details_name'),
  itemPrice: (page) => page.locator('.inventory_details_price'),
  addToCartButton: (page) => page.locator('[data-test="add-to-cart"]'),
};

module.exports = { itemSelectors };
