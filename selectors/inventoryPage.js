const inventorySelectors = {
  inventoryItem: (page) => page.locator('.inventory_item'),
  inventoryItemName: (page) => page.locator('.inventory_item_name'),
  inventoryItemDescription: (page) => page.locator('.inventory_item_desc'),
  inventoryItemPrice: (page) => page.locator('.inventory_item_price'),

  // saucedemo generates button IDs from product names: "Sauce Labs Backpack" - "add-to-cart-sauce-labs-backpack"
  addToCartButton: (page, itemName) => {
    const slug = itemName.toLowerCase().replace(/\s+/g, '-');
    return page.locator(`[data-test="add-to-cart-${slug}"]`);
  },

  sortDropdown: (page) => page.locator('.product_sort_container'),
  cartLink: (page) => page.locator('.shopping_cart_link'),
  cartBadge: (page) => page.locator('.shopping_cart_badge'),
};

module.exports = { inventorySelectors };
