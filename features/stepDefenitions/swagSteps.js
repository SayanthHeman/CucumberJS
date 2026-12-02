const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');


Given('I am on the Sauce Labs login page',async function () {
  const login = this.poManager.getLoginPage();
  await login.gotoLoginPage();
});

When('I login with username {string} and password {string}', async function (username, password) {
  const login = this.poManager.getLoginPage();
  await login.loginCredentials(username, password);
});

Then('I should be redirected to the inventory page',async function () {
  await expect(this.page).toHaveURL(/inventory\.html/);
});

When('I add {string} to the cart',async function (productName) {
  const dashboard = this.poManager.getDashboardPage();
  await dashboard.selectProduct(productName);
  this.productName = productName;
});

When('I go to the cart page',async function () {
  const cart = this.poManager.getCartPage();
  await cart.gotoCart();
});

Then('the item should be visible in the cart',async function () {
  const cart = this.poManager.getCartPage();
  await cart.verifyItemInCart(this.productName);
});

When('I proceed to checkout',async function () {
  const cart = this.poManager.getCartPage();
  await cart.navigateToCheckout();
});

When('I enter my details as {string} {string} {string}',async function (firstName, lastName, postalCode) {
  const cart = this.poManager.getCartPage();
  await cart.fillFields(firstName, lastName, postalCode);
});

When('I click cancel checkout',async function () {
  const cart = this.poManager.getCartPage();
  await cart.cancelCheckout();
});

When('I proceed to checkout again',async function () {
  const cart = this.poManager.getCartPage();
  await cart.navigateToCheckout();
});

When('I continue checkout',async function () {
  const cart = this.poManager.getCartPage();
  await cart.continueCheckout();
});

Then('the order summary should contain {string}',async function (productName) {
  const summary = this.poManager.getOrderSummaryPage();
  this.summaryContent = await summary.getSummaryText();
  expect(this.summaryContent).toContain(productName);
});

Then('the total should be displayed',async function () {
  expect(this.summaryContent).toMatch(/Total:\s*\$\d+\.\d{2}/);
});

When('I finish the order',async function () {
  const summary = this.poManager.getOrderSummaryPage();
  await summary.finishOrder();
});

Then('I should see the thank you message',async function () {
  await expect(this.page.getByRole('heading', {
    name: 'Thank you for your order!',
    level: 2
  })).toBeVisible();
});

When('I logout',async function () {
  const logoutPage = this.poManager.logoutFromPage();
  await logoutPage.LogoutPage();
});

Then('I should see an error message {string}',async function (message) {
  const login = this.poManager.getLoginPage();
  const errorText = await login.getErrorMessage();
  expect(errorText).toContain(message);
});
