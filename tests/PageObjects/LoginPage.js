class LoginPage 
{
    constructor(page)
    {
        this.page = page;
        this.userName = page.locator("input[type ='email']");
        this.password = page.locator("input[type ='password']");
        this.signIn = page.locator("input[name='login']");
    } 

    async login(userName, password)
    {
         await this.userName.fill(userName);
         await this.password.fill(password);
         await this.signIn.click();
         await this.page.waitForLoadState('networkidle');
    }

    async landOnLoginpage()
    {
        await this.page.goto('https://rahulshettyacademy.com/client/auth/login');
    }

}

module.exports = {LoginPage};