const {test,expect} = require('@playwright/test');
test.describe.configure({mode:'parallel'});
//Normal Function
test("tc name", async function()
{
    //playwright code here;
});

//Anonymous function
test("tc name2", async()=>
{
   //playwright code here;
})

//Browser with inbuilt cookeies
test("tc3",async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://")
})

//Browser without any cookies
test("tc4",async({page})=>
{
    await page.goto("https://")
});

test("tc5",async({page})=>
{
   await page.goto("https://google.com");
   console.log(await page.title());
   await expect(page).toHaveTitle("Google");
});


test("@Web tc6",async({page})=>
{
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   console.log(await page.title());
   await page.locator('#username').fill('aman');
   await page.locator('#password').fill('singh');
   await page.locator("[name='signin']").click();
   console.log(await page.locator("[style='display: block;']").textContent());
   await expect(page.locator("[style = 'display: block;']")).toContainText("Incorrect");

   await page.locator('#username').fill("");
   await page.locator('#username').fill('rahulshettyacademy');
   await page.locator('#password').fill("");
   await page.locator('#password').fill('learning');
   await page.locator("[name='signin']").click();
   console.log(await page.locator('.card-body a').nth(0).textContent());
   const cards=page.locator('.card-body a');
   console.log(await cards.allTextContents());
   
});


test('tc7', async({page})=>
{
   await page.goto('https://rahulshettyacademy.com/client/auth/login');
   /*await page.locator('.text-reset').click();
   await page.locator("[type='firstName']").fill('Aman');
   await page.locator("[type='lastName']").fill('Singh');
   await page.locator("[type='email']").fill('aman@gmail.com');
   await page.locator("[formcontrolname='userMobile']").fill('9876789009');
   await page.locator("[formcontrolname='occupation']").click();
   await page.locator("select option").nth(3).click();
   await page.locator("[value='Male']").click();
   await page.locator("[formcontrolname='userPassword']").fill('Aman@0311');
   await page.locator("[formcontrolname='confirmPassword']").fill('Aman@0311');
   await page.locator("[type='checkbox']").click();
   await page.locator('#login').click();
   await page.locator("[routerlink='/auth']").click();  */
   await page.locator("[type='email']").fill('hela@gmail.com');
   await page.locator("[type='password']").fill('Hela@0311');
   await page.locator("[name='login']").click();
   
   await page.waitForLoadState('networkidle');
   //await page.locator(".card-body b").first().waitFor();
   console.log(await page.locator(".card-body b").allTextContents());
});


test('tc8', async({page})=>
{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const dropdown = page.locator("[data-style= 'btn-info']");
    dropdown.selectOption('consult');
    await page.locator('.radiotextsty').nth(1).click();
    await page.locator('#okayBtn').click();
    console.log(await page.locator('.radiotextsty').nth(1).isChecked());
    await expect(page.locator('.radiotextsty').nth(1)).toBeChecked();
    await page.locator("[type='checkbox']").click();
    await page.locator("[type='checkbox']").uncheck();
    expect(await page.locator("[type='checkbox']").isChecked()).toBeFalsy();
    const doc = page.locator("[target='_blank']");
    await expect(doc).toHaveAttribute('class','blinkingText');
});

test('tc9', async({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const [newPage] = await Promise.all(
        [
            context.waitForEvent('page'),
            page.locator('.blinkingText').click(),
        ]
    );

    const text = await newPage.locator('div .red').textContent();
    const array = text.split('@');
    const dom = array[1].split(' ')[0];
    await page.locator("[name='username']").fill(dom);
    await page.pause();
    console.log(await page.locator("[name='username']").inputValue());
});



test.only('tc10', async({page})=>{
    
    const email = "aman3@gmail.com"
    const productName = 'ZARA COAT 3';
    const products = page.locator('.card-body');
    await page.goto('http://rahulshettyacademy.com/client/auth/login');
    await page.locator("input[type='email']").fill(email);
    await page.locator("input[type='password']").fill('Dummy@0306');
    await page.locator("input[type='submit']").click();
    await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').first().waitFor();
    const titles = await page.locator('.card-body b').allTextContents();
    const count = await products.count();
    console.log(titles);
    for(let i=0;i<count;++i)
        {
            if(await products.nth(i).locator('b').textContent() === productName)
            {
               await products.nth(i).locator(".fa-shopping-cart").click();
               break;
            }
        }
    await page.locator("button[routerlink *= 'cart']").click();
    await page.locator(".cart ul li div div[class='cartSection'] h3").first().waitFor();
    const cartList = page.locator(".cart ul li div div[class='cartSection'] h3");
    const cartCount = await cartList.count();
    console.log(cartCount);
    console.log(await cartList.allTextContents());
    for(let j=0;j<cartCount;j++)
    {
        if(await cartList.nth(j).textContent() === productName)
        {
            console.log('Test successful')
            break;
        }
    }
    await page.locator('.totalRow button').click();
    await page.locator("input[placeholder='Select Country']").pressSequentially('ind');
    const options = page.locator("section[class='ta-results list-group ng-star-inserted']");
    await options.waitFor();
    const cnt = await options.locator("button").count();
    for(let k=0;k<cnt;++k)
    {
        if(await options.locator('button').nth(k).textContent() === ' India')
        {
           await options.locator('button').nth(k).click();
           break;
        }
    }
    await page.pause();
    await expect(page.locator('.user__name label')).toHaveText(email);
    await page.locator(".field input").nth(2).fill("063");
    await page.locator(".field input").nth(3).fill("Hela");
    
    await page.locator(".action__submit").click();
    await page.locator('.hero-primary').waitFor();
    await expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator("td label").last().textContent();
    console.log(orderId);
    await page.locator("button[routerlink='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    const ordersCount = await page.locator("tbody tr").count();
    const ordersLoc = page.locator("tbody tr");
    for(let l=0;l<ordersCount;++l)
    { 

        const orId = await ordersLoc.nth(l).locator("th").textContent();
        if(orderId.includes(orId))
        {
            console.log('Test successful again')
            await ordersLoc.nth(l).locator("td button[class='btn btn-primary']").click();
            break;
        }
    }
    await page.pause();
});


test('tc11',async({page})=>
    {
       await page.goto('http://rahulshettyacademy.com/angularpractice/');
       await page.getByLabel("Check me out if you Love IceCreams!").click();
       await page.getByLabel("Gender").selectOption("Male");
       await page.getByLabel("Employed").click();
       await page.getByPlaceholder("Password").fill("aman");
       await page.getByRole("button",{name:'Submit'}).click();
       await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
       await page.getByRole("link",{name:'Shop'}).click();
       await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole('button').click();
    });


    test.only('tc12', async({page})=>{
    
    const email = "aman3@gmail.com"
    const productName = 'ZARA COAT 3';
    const products = page.locator('.card-body');
    await page.goto('http://rahulshettyacademy.com/client/auth/login');
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill('Dummy@0306');
    await page.getByRole("button",{name:'login'}).click();
    await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').first().waitFor();

    await page.locator('.card-body b').filter({hasText: productName})
    .getByRole("button",{name:'Add To Cart'}).click();
    await page.getByRole('listitem').getByRole("button",{name:'cart'}).click();
    await page.locator(".cart ul li div div[class='cartSection'] h3").first().waitFor();
    const cartList = page.locator(".cart ul li div div[class='cartSection'] h3");
    await expect(page.getByText(productName)).toBeVisible();
    await page.getByRole('button',{name:'Checkout'}).click();
    await page.getByPlaceholder("Select Country").pressSequentially('ind');
    const options = page.locator("section[class='ta-results list-group ng-star-inserted']");
    await options.waitFor();
    const cnt = await options.locator("button").count();
    for(let k=0;k<cnt;++k)
    {
        if(await options.locator('button').nth(k).textContent() === ' India')
        {
           await options.locator('button').nth(k).click();
           break;
        }
    }
    await page.pause();
    await expect(page.locator('.user__name label')).toHaveText(email);
    await page.locator(".field input").nth(2).fill("063");
    await page.locator(".field input").nth(3).fill("Hela");
    
    await page.locator(".action__submit").click();
    await page.locator('.hero-primary').waitFor();
    await expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator("td label").last().textContent();
    console.log(orderId);
    await page.locator("button[routerlink='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    const ordersCount = await page.locator("tbody tr").count();
    const ordersLoc = page.locator("tbody tr");
    for(let l=0;l<ordersCount;++l)
    { 

        const orId = await ordersLoc.nth(l).locator("th").textContent();
        if(orderId.includes(orId))
        {
            console.log('Test successful again')
            await ordersLoc.nth(l).locator("td button[class='btn btn-primary']").click();
            break;
        }
    }
    await page.pause();
});


test.only('calendar',async({page})=>
{
    const month='6';
    const date='15';
    const year='27';
    const expectedList = [month,date,year];
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.getByText(year).click();
    await page.locator('.react-calendar__year-view__months__month').nth(Number(month)-1).click();
    await page.locator('//abbr[text()='+date+']').click();
    const input =page.locator('react-date-picker__inputGroup__input');
    for(let i=0;i<expectedList.length;i++)
    {
        const val = await input.nth(i).inputValue();
        expect(val).toEqual(expectedList(i));
    }
});