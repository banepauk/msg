const { test } = require('@playwright/test');
const { users, products } = require('../data/users');
const { login } = require('../steps/login.steps');
const {
  clickItemByName,
  goToCart,
  verifyInventoryPageLoaded,
  verifyItemVisible,
  verifyAllItemsHaveDescriptions,
  verifyAllItemsHavePrices,
} = require('../steps/inventory.steps');
const {
  verifyCartPageDisplayed,
  verifyCartNotEmpty,
  verifyItemInCart,
  verifyCartItemsHaveDescriptions,
  verifyCartItemsHavePrices,
} = require('../steps/cart.steps');
const {
  addItemToCartFromDetail,
  verifyItemDetailPageDisplayed,
  verifyItemDetails,
  verifyAddToCartButtonText,
} = require('../steps/item.steps');

test.describe('Problem User Item Add', () => {
  const targetProduct = products.backpack;

  test('should add item from detail page as problem user', async ({ page }) => {
    await test.step('Given I am on the login page', async () => {
      await page.goto('/');
    });

    await test.step('When I login as problem user', async () => {
      await login(page, users.problem.username, users.problem.password);
    });

    await test.step('Then I should see the inventory page with all products', async () => {
      await verifyInventoryPageLoaded(page);
      await verifyAllItemsHaveDescriptions(page);
      await verifyAllItemsHavePrices(page);
    });

    await test.step('When I click on the item by name', async () => {
      await verifyItemVisible(page, targetProduct.name);
      await clickItemByName(page, targetProduct.name);
    });

    await test.step('Then I should see the item detail page with correct info', async () => {
      await verifyItemDetailPageDisplayed(page);
      await verifyItemDetails(page, targetProduct.name);
    });

    await test.step('When I add the item to cart from detail page', async () => {
      await verifyAddToCartButtonText(page);
      await addItemToCartFromDetail(page);
    });

    await test.step('And I go to the cart', async () => {
      await goToCart(page);
      await verifyCartPageDisplayed(page);
    });

    await test.step('Then the item should be in the cart with details', async () => {
      await verifyCartNotEmpty(page);
      await verifyItemInCart(page, targetProduct.name);
      await verifyCartItemsHaveDescriptions(page, 1);
      await verifyCartItemsHavePrices(page, 1);
    });
  });
});
