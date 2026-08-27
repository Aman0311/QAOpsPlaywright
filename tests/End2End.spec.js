const {test,expect} = require('@playwright/test');

test("End to End", async({browser})=>
{
   const context = await browser.newContext();
   const page = await context.newPage();
   const product = "ZARA COAT 3";
   let orderId;
   let l =0;
   await page.goto("https://rahulshettyacademy.com/client/auth/login");
   await page.locator("input[type ='email']").fill("hela@gmail.com");
   await page.locator("input[type ='password']").fill("Hela@0311");
   await page.locator("input[name='login']").click();
   await page.locator(".card .card-body").first().waitFor();
   const card = page.locator(".card .card-body");
   const count = await card.count();
   for(let i=0; i<count; ++i)
   {
       if(await card.nth(i).locator("h5 b").textContent()===product)
       {
           await card.nth(i).locator("button").last().click();
           break;
       }
   }
   await page.locator("button[routerlink='/dashboard/cart']").click();
   const cartItems = page.locator(".cartWrap .items");
   const cartCount = await cartItems.count();
   for(let j=0;j<cartCount;j++)
   {

       if(await cartItems.nth(j).locator("div div h3").textContent()===product)
       {
            orderId = await cartItems.nth(j).locator("div div .itemNumber").textContent();
            break;
       }
   }
   const arrOrd = orderId.split('#');
   const acOrId = arrOrd[1];
   console.log(acOrId);
   await page.locator("li button[type='button']").click();
   
   const dd = page.locator(".small .ddl").first();
   await dd.selectOption("06");
   const dd2 = page.locator(".small .ddl").last();
   await dd2.selectOption("30");
   await page.locator(".small input").first().fill("045");
   await page.locator(".row .field .txt").nth(2).fill("Aman");
   await page.locator("input[placeholder='Select Country']").pressSequentially("Ind");
   const list = page.locator("section .list-group-item");
   await list.first().waitFor();
   const listCount = await list.count();
   for(let k=0;k<listCount;k++)
   {
     if(await list.nth(k).locator('span').textContent()===" India")
     {
        await list.nth(k).locator('span').click();
        break;
     }
   }
   await page.locator(".actions .btnn").click();
   const placed = page.locator("label[class='ng-star-inserted']");
   await placed.first().waitFor();
   const placedCount = await placed.count();
   console.log(placedCount)
   
   for(let m=0;m<placedCount;m++)
   {
    const text = await placed.nth(m).textContent();
    if(text.includes(acOrId))
    {
        l=m;
        break;
    }
   }
   const orId = (await placed.nth(l).textContent()).split("|");
   const req = orId[1].trim();
   await page.locator("label[routerlink ='/dashboard/myorders']").click();
   const tableRows = page.locator("table tbody tr");
   await tableRows.first().waitFor();
   const tableCount = await tableRows.count();
   for(let n = 0;n<count;n++)
   {
    const getId = await tableRows.nth(n).locator('th').textContent();
    console.log(getId);
      if(getId.includes(req))
      {
        console.log('control is here');
        await tableRows.nth(n).locator('td button').first().click();
        break;
      }
   }
   const prod = await page.locator("div .title").textContent();
   console.log(prod.includes(product));
   await page.pause();
}
)