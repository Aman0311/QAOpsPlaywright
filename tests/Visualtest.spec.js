const {test,expect} = require('@playwright/test')

test('Screenshot',async({page})=>
{
    await page.goto('https://www.google.com/');
    await page.screenshot({path: 'landing.png'});
})

test.only('Visual',async({page})=>
{
    await page.goto('https://www.google.com/');
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
})