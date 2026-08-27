const {test,expect} = require ('@playwright/test')

test("@Web playwright locators", async({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator("input[name='name']").first().fill("Aman");
    await page.locator("input[name='email']").fill("aman@gmail.com");
    await page.getByPlaceholder('Password').fill("Aman@0311");
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Gender').selectOption('Male');
    await page.getByLabel('Employed').click();
    await page.locator("input[name='bday']").pressSequentially("03061998");
    await page.getByRole('button',{name:"Submit"}).click();
    await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
    await page.getByRole('link',{name:'Shop'}).click();
    await page.locator('app-card').filter({hasText: 'Blackberry'}).getByRole('button',{name:'Add'}).click();
    await page.pause();

});