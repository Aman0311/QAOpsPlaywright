const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./PageObjects/LoginPage')
const { Dashboard } = require('./PageObjects/Dashboard')
const { Cart } = require('./PageObjects/Cart')
const { Checkout } = require('./PageObjects/Checkout')
const { OrderHistory } = require('./PageObjects/OrderHistory')
const dataSet = JSON.parse(JSON.stringify(require('./Utils/data.json')));

for (const data of dataSet) {
  test(`End to End for ${data.product}`, async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    let orderId;
    let l = 0;
    const loginPage = new LoginPage(page);
    await loginPage.landOnLoginpage();
    await loginPage.login(data.userName, data.password);
    //Dashboard page
    const dashboard = new Dashboard(page);
    await dashboard.addDesiredProduct(data.product)
    await dashboard.goToCart();
    //Cart Page
    const cart = new Cart(page);
    const acOrId = await cart.getOrderId(data.product, orderId);

    //Checkout Page(aman)
    const checkout = new Checkout(page);
    const req = await checkout.placeOrder(acOrId, l)

    //OrderHistory
    const orderHistory = new OrderHistory(page);
    await orderHistory.validateOrder(data.product, req);
  }
  )
}