const { test } = require('@playwright/test');
const { users, checkoutInfo, products, checkoutExpected } = require('../data/users');
const { login, verifyLoginPageDisplayed } = require('../steps/login.steps');
const {
  addItemToCart,
  goToCart,
  verifyInventoryPageLoaded,
  verifyCartBadgeCount,
  verifyAllItemsHaveDescriptions,
  verifyAllItemsHavePrices,
  verifyProductDetails,
} = require('../steps/inventory.steps');
const {
  proceedToCheckout,
  removeNthItemFromCart,
  verifyCartPageDisplayed,
  verifyCartItemCount,
  verifyItemNotInCart,
  verifyCartItemsHaveDescriptions,
  verifyCartItemsHavePrices,
  verifyCartItemsHaveQuantity,
  verifyCartProductDetails,
} = require('../steps/cart.steps');
const {
  fillCheckoutInfo,
  continueCheckout,
  finishCheckout,
  verifyCheckoutStepOneDisplayed,
  verifyCheckoutFormFilled,
  verifyCheckoutCompleteDisplayed,
  verifyOrderConfirmation,
  verifyCompleteCheckoutOverview,
  verifyCheckoutProductDetails,
} = require('../steps/checkout.steps');

test.describe('Full Purchase Flow', () => {
  test('should complete purchase with standard user', async ({ page }) => {
    const allProducts = [
      products.backpack,
      products.bikeLight,
      products.boltTShirt,
      products.fleeceJacket,
      products.onesie,
      products.redTShirt,
    ];

    await test.step('Given I am on the login page', async () => {
      await page.goto('/');
      await verifyLoginPageDisplayed(page);
    });

    await test.step('When I login as standard user', async () => {
      await login(page, users.standard.username, users.standard.password);
    });

    await test.step('Then I should see the inventory page with all products', async () => {
      await verifyInventoryPageLoaded(page, 6);
      await verifyAllItemsHaveDescriptions(page, 6);
      await verifyAllItemsHavePrices(page, 6);
    });

    await test.step('And I verify a specific product details', async () => {
      await verifyProductDetails(page, products.backpack);
    });

    await test.step('When I add all items to cart', async () => {
      for (const product of allProducts) {
        await addItemToCart(page, product.name);
      }
      await verifyCartBadgeCount(page, 6);
    });

    await test.step('And I go to the cart', async () => {
      await goToCart(page);
      await verifyCartPageDisplayed(page);
    });

    let removedItem;
    await test.step('And I find the 3rd item and remove it', async () => {
      removedItem = await removeNthItemFromCart(page, 3);
    });

    await test.step('Then I should see 5 items in cart', async () => {
      await verifyCartItemCount(page, 5);
      await verifyItemNotInCart(page, removedItem);
      await verifyCartItemsHaveDescriptions(page, 5);
      await verifyCartItemsHavePrices(page, 5);
      await verifyCartItemsHaveQuantity(page, 5);
    });

    await test.step('When I proceed to checkout', async () => {
      await proceedToCheckout(page);
      await verifyCheckoutStepOneDisplayed(page);
    });

    await test.step('And I fill in checkout information', async () => {
      await fillCheckoutInfo(page, checkoutInfo);
      await verifyCheckoutFormFilled(page, checkoutInfo);
      await continueCheckout(page);
    });

    await test.step('Then I should see checkout overview with 5 items', async () => {
      await verifyCompleteCheckoutOverview(page, 5, checkoutExpected);
    });

    await test.step('When I finish the checkout', async () => {
      await finishCheckout(page);
      await verifyCheckoutCompleteDisplayed(page);
    });

    await test.step('Then I should see the order confirmation', async () => {
      await verifyOrderConfirmation(page);
    });
  });
});
