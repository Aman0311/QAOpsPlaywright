const { Given, When, Then } = require('@cucumber/cucumber');
const playwright = require('playwright');
const { LoginPage } = require('../../tests/PageObjects/LoginPage');
const { Dashboard } = require('../../tests/PageObjects/Dashboard');
const { Cart } = require('../../tests/PageObjects/Cart');
const { Checkout } = require('../../tests/PageObjects/Checkout');
const { OrderHistory } = require('../../tests/PageObjects/OrderHistory');

let orderId;
let acOrId;
let req;
let l = 0;

Given('User logs in with {string} and {string}', async function (usName, ps) {
    await this.loginPage.landOnLoginpage();
    await this.loginPage.login(usName, ps);
});

When('User adds {string} to cart and moves to cart page', async function (product) {
    const dashboard = new Dashboard(this.page);
    await dashboard.addDesiredProduct(product)
    await dashboard.goToCart();
});

When('User gets the orderId for {string}', async function (product) {
    const cart = new Cart(this.page);
    acOrId = await cart.getOrderId(product, orderId);
});

When('User checksout', async function () {
    const checkout = new Checkout(this.page);
    req = await checkout.placeOrder(acOrId, l)
});

Then('User validates the correct order {string} in order history', {timeout: 100*1000}, async function (product) {
    const orderHistory = new OrderHistory(this.page);
    await orderHistory.validateOrder(product, req);
});