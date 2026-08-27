const {test, expect} = require('@playwright/test')

test('Request Intercept', async({page}) =>
{
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill('hela@gmail.com');
    await page.locator('#userPassword').fill('Hela@0311');
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await page.locator("button[routerlink*='myorders']").click();



    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*',
        route => route.continue({url:'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=79242z8c5008f6a98936bxfc'})
    );
    await page.locator("button:has-text('View')").first().click();
    await expect(page.locator("p[class='blink_me']")).toHaveText('You are not authorize to view this order');
})