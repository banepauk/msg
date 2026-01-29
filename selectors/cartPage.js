const cartSelectors = {
  cartItem: (page) => page.locator('.cart_item'),
  cartItemName: (page) => page.locator('.inventory_item_name'),
  cartItemDescription: (page) => page.locator('.inventory_item_desc'),
  cartItemPrice: (page) => page.locator('.inventory_item_price'),
  cartItemQuantity: (page) => page.locator('.cart_quantity'),
  checkoutButton: (page) => page.locator('[data-test="checkout"]'),
};

module.exports = { cartSelectors };
