const {test,expect} = require('@playwright/test')

test('Navigate', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await page.goto('https://www.google.com/');
    await page.pause();
    await page.goBack();
    await page.goForward();
}
)

test('Visibility', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();
})

test('PopUps/Dialogs', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    page.on('dialog', dialog => dialog.accept());
    //page.on('dialog', dialog => dialog.dismiss());
    await page.locator('#confirmbtn').click();
})

test('Hover', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await page.pause();
    await page.locator('#mousehover').hover();
})

test.only('Frames', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    const frame = page.frameLocator('#courses-iframe');
    await frame.locator("li a[href='lifetime-access']:visible").click();
    const text = await frame.locator('.text h2').textContent();
    console.log(text.split(" ")[1]);
})