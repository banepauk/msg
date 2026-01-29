const { expect } = require('@playwright/test');
const { loginSelectors } = require('../selectors/loginPage');

async function login(page, username, password) {
  console.log(`[LOGIN] Logging in as: ${username}`);
  await loginSelectors.usernameInput(page).fill(username);
  await loginSelectors.passwordInput(page).fill(password);
  await loginSelectors.loginButton(page).click();
}

async function verifyLoginPageDisplayed(page) {
  await expect(page).toHaveTitle(/Swag Labs/);
  await expect(loginSelectors.usernameInput(page)).toBeVisible();
  await expect(loginSelectors.passwordInput(page)).toBeVisible();
  await expect(loginSelectors.loginButton(page)).toBeVisible();
  await expect(loginSelectors.errorMessage(page)).not.toBeVisible();
}

async function verifyLockedUserError(page) {
  const errorMessage = loginSelectors.errorMessage(page);
  await expect(errorMessage).toBeVisible();
  const errorText = await errorMessage.textContent();
  expect(errorText).toContain('locked out');
  console.log(`[LOGIN] Error: ${errorText}`);
}

async function verifyStillOnLoginPage(page, username) {
  await expect(page).toHaveURL('/');
  await expect(loginSelectors.usernameInput(page)).toBeVisible();
  await expect(loginSelectors.usernameInput(page)).toHaveValue(username);
}

async function dismissErrorAndVerify(page) {
  const errorButton = page.locator('.error-button');
  await errorButton.click();
  await expect(loginSelectors.errorMessage(page)).not.toBeVisible();
}

async function verifyFormStillFunctional(page) {
  await loginSelectors.usernameInput(page).clear();
  await loginSelectors.passwordInput(page).clear();
  await loginSelectors.usernameInput(page).fill('test');
  await expect(loginSelectors.usernameInput(page)).toHaveValue('test');
}

module.exports = {
  login,
  verifyLoginPageDisplayed,
  verifyLockedUserError,
  verifyStillOnLoginPage,
  dismissErrorAndVerify,
  verifyFormStillFunctional,
};
