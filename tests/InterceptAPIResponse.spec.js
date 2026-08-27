const {test, expect, request} = require('@playwright/test')

const fakePayload = {message:"No Product in Cart"};

test('Intercept API Response', async({page}) =>
{
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill('hela@gmail.com');
    await page.locator('#userPassword').fill('Hela@0311');
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',
        async route => {
            //const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayload);
            //console.log('Route intercepted:', route.request().url());
            await route.fulfill(
                {
                    //response,
                    body,
                }
            )
        }
    );
    await page.locator("li button[routerlink='/dashboard/myorders']").click();
    await page.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*'),
    await page.pause();

})