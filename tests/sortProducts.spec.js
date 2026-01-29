const { test } = require('@playwright/test');
const { users } = require('../data/users');
const { login } = require('../steps/login.steps');
const {
  sortProducts,
  verifyInventoryPageLoaded,
  verifyItemsSortedByName,
} = require('../steps/inventory.steps');

test.describe('Sort Products', () => {
  test('should sort products by name correctly', async ({ page }) => {
    await test.step('Given I am on the login page', async () => {
      await page.goto('/');
    });

    await test.step('When I login as standard user', async () => {
      await login(page, users.standard.username, users.standard.password);
    });

    await test.step('Then I should see the inventory page', async () => {
      await verifyInventoryPageLoaded(page);
    });

    await test.step('When I sort by name A to Z', async () => {
      await sortProducts(page, 'az');
    });

    await test.step('Then items should be sorted A to Z', async () => {
      await verifyItemsSortedByName(page, 'az');
    });

    await test.step('When I sort by name Z to A', async () => {
      await sortProducts(page, 'za');
    });

    await test.step('Then items should be sorted Z to A', async () => {
      await verifyItemsSortedByName(page, 'za');
    });
  });
});
