const {test,expect,request} = require('@playwright/test');
const {APIUtils} = require('./Utils/APIUtils')

const loginPayload = {userEmail:'hela@gmail.com', userPassword:'Hela@0311'};
const orderPayload = {orders: [{country: "Oman", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};
let response;
test.beforeAll( async()=>
{
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);
    console.log(response);

});

test('Order', async({page})=>
{
    await page.addInitScript(value =>{
        window.localStorage.setItem('token', value);
    }, response.token);
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    await page.locator("button[routerlink ='/dashboard/myorders']").click();
   const tableRows = page.locator("table tbody tr");
   await tableRows.first().waitFor();
   const tableCount = await tableRows.count();
   for(let n = 0;n<tableCount;n++)
   {
    const getId = await tableRows.nth(n).locator('th').textContent();
    console.log(getId);
      if(getId.includes(response.orderId))
      {
        await tableRows.nth(n).locator('td button').first().click();
        break;
      }
   }
    await page.pause();
}
)