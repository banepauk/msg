const { test } = require('@playwright/test');
const { users } = require('../data/users');
const {
  login,
  verifyLoginPageDisplayed,
  verifyLockedUserError,
  verifyStillOnLoginPage,
  dismissErrorAndVerify,
  verifyFormStillFunctional,
} = require('../steps/login.steps');

test.describe('Locked User Login', () => {
  test('should show error message for locked out user', async ({ page }) => {
    await test.step('Given I am on the login page', async () => {
      await page.goto('/');
      await verifyLoginPageDisplayed(page);
    });

    await test.step('When I attempt to login as locked out user', async () => {
      await login(page, users.locked.username, users.locked.password);
    });

    await test.step('Then I should see an error message', async () => {
      await verifyLockedUserError(page);
    });

    await test.step('And I should remain on the login page', async () => {
      await verifyStillOnLoginPage(page, users.locked.username);
    });

    await test.step('And the error can be dismissed', async () => {
      await dismissErrorAndVerify(page);
    });

    await test.step('And the login form is still functional', async () => {
      await verifyFormStillFunctional(page);
    });
  });
});
