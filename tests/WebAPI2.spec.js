const {test,expect,request} = require('@playwright/test');

let webContext;
test.beforeAll(async ({browser}) =>
{
    console.log('Hello')
    const context = await browser.newContext();
    const page  = await context.newPage()
    await page.goto('https://rahulshettyacademy.com/client');
    await page.locator('#userEmail').fill('hela@gmail.com');
    await page.locator('#userPassword').fill('Hela@0311');
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path: 'state.json'});
    webContext = await browser.newContext({storageState:'state.json'});
}

)

test('login', async() =>
{
    const page = await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
})