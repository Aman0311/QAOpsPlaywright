const {test, expect, request, response} = require('@playwright/test')

test('Request Intercept', async({page}) =>
{
    await page.route('https://rahulshettyacademy.com/api/ecom/auth/login',route=> route.abort());
    page.on('request',request => console.log(request.url()));
    page.on('response',response => console.log(response.url(), response.status()));
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill('hela@gmail.com');
    await page.locator('#userPassword').fill('Hela@0311');
    await page.locator('#login').click();
    page.pause();
    await page.waitForLoadState('networkidle');
    await page.locator("button[routerlink*='myorders']").click();
})