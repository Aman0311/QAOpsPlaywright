const playwright = require('@playwright/test');
const {Before, After, BeforeStep, AfterStep, Status} = require('@cucumber/cucumber');
const {LoginPage} = require('../tests/PageObjects/LoginPage')

Before({tags:"@Addidas or @Zara"}, async function()
{
    const browser = await playwright.chromium.launch({headless: false});
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.loginPage = new LoginPage(this.page);
});