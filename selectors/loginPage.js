const loginSelectors = {
  usernameInput: (page) => page.locator('[data-test="username"]'),
  passwordInput: (page) => page.locator('[data-test="password"]'),
  loginButton: (page) => page.locator('[data-test="login-button"]'),
  errorMessage: (page) => page.locator('[data-test="error"]'),
};

module.exports = { loginSelectors };
