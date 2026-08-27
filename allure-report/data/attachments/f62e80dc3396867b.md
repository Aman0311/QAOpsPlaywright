# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UIBasicstest.spec.js >> tc12
- Location: tests/UIBasicstest.spec.js:215:10

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.card-body b').filter({ hasText: 'ZARA COAT 3' }).getByRole('button', { name: 'Add To Cart' })

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e5]:
    - generic [ref=e7]:
      - link "Automation Automation Practice":
        - /url: ""
        - generic [ref=e8] [cursor=pointer]:
          - heading "Automation" [level=3] [ref=e9]
          - paragraph [ref=e10]: Automation Practice
    - text: 
    - link "Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire" [ref=e11] [cursor=pointer]:
      - /url: https://techsmarthire.com/
    - list [ref=e12]:
      - listitem [ref=e13] [cursor=pointer]:
        - button " HOME" [ref=e14]:
          - generic [ref=e15]: 
          - text: HOME
      - listitem
      - listitem [ref=e16] [cursor=pointer]:
        - button " ORDERS" [ref=e17]:
          - generic [ref=e18]: 
          - text: ORDERS
      - listitem [ref=e19] [cursor=pointer]:
        - button " Cart" [ref=e20]:
          - generic [ref=e21]: 
          - text: Cart
      - listitem [ref=e22] [cursor=pointer]:
        - button "Sign Out" [ref=e23]:
          - generic [ref=e24]: 
          - text: Sign Out
  - text:    
  - generic [ref=e25]:
    - paragraph [ref=e26]: Home | Search
    - heading "Filters" [level=4] [ref=e28]
    - generic [ref=e29]:
      - textbox "search" [ref=e31]
      - generic [ref=e32]:
        - heading "Price Range" [level=6] [ref=e33]
        - generic [ref=e34]:
          - textbox "Min Price" [ref=e36]
          - textbox "Max Price" [ref=e38]
      - generic [ref=e39]:
        - heading "Categories" [level=6] [ref=e40]
        - generic [ref=e41]: 
        - generic [ref=e43]:
          - checkbox [ref=e44]
          - generic [ref=e45]: fashion
        - generic [ref=e46]:
          - checkbox [ref=e47]
          - generic [ref=e48]: electronics
        - generic [ref=e49]:
          - checkbox [ref=e50]
          - generic [ref=e51]: household
      - generic [ref=e52]:
        - heading "Sub Categories" [level=6] [ref=e53]
        - generic [ref=e54]: 
        - generic [ref=e56]:
          - checkbox [ref=e57]
          - generic [ref=e58]: t-shirts
        - generic [ref=e59]:
          - checkbox [ref=e60]
          - generic [ref=e61]: shirts
        - generic [ref=e62]:
          - checkbox [ref=e63]
          - generic [ref=e64]: shoes
        - generic [ref=e65]:
          - checkbox [ref=e66]
          - generic [ref=e67]: mobiles
        - generic [ref=e68]:
          - checkbox [ref=e69]
          - generic [ref=e70]: laptops
      - generic [ref=e71]:
        - heading "Search For" [level=6] [ref=e72]
        - generic [ref=e73]: 
        - generic [ref=e75]:
          - checkbox [ref=e76]
          - generic [ref=e77]: men
        - generic [ref=e78]:
          - checkbox [ref=e79]
          - generic [ref=e80]: women
  - generic [ref=e81]:
    - generic [ref=e82]:
      - generic [ref=e83]:
        - generic [ref=e84]: Showing 3 results |
        - generic [ref=e85]: User can only see maximum 9 products on a page
      - generic [ref=e86]:
        - generic [ref=e90]:
          - heading "ADIDAS ORIGINAL" [level=5] [ref=e91]
          - generic [ref=e92]: $ 11500
          - button "View" [ref=e94] [cursor=pointer]:
            - generic [ref=e95]: 
            - text: View
          - button " Add To Cart" [ref=e96] [cursor=pointer]:
            - generic [ref=e97]: 
            - text: Add To Cart
        - generic [ref=e101]:
          - heading "ZARA COAT 3" [level=5] [ref=e102]
          - generic [ref=e103]: $ 11500
          - button "View" [ref=e105] [cursor=pointer]:
            - generic [ref=e106]: 
            - text: View
          - button " Add To Cart" [ref=e107] [cursor=pointer]:
            - generic [ref=e108]: 
            - text: Add To Cart
        - generic [ref=e112]:
          - heading "iphone 13 pro" [level=5] [ref=e113]
          - generic [ref=e114]: $ 55000
          - button "View" [ref=e116] [cursor=pointer]:
            - generic [ref=e117]: 
            - text: View
          - button " Add To Cart" [ref=e118] [cursor=pointer]:
            - generic [ref=e119]: 
            - text: Add To Cart
    - list "Pagination" [ref=e124]:
      - listitem [ref=e125]:
        - text: «
        - generic [ref=e126]:
          - text: Previous
          - generic [ref=e127]: page
      - listitem [ref=e128]:
        - generic [ref=e129]: You're on page
        - text: "1"
      - listitem [ref=e130]:
        - generic [ref=e131]:
          - text: Next
          - generic [ref=e132]: page
        - text: »
  - generic [ref=e133]: Design and Developed By - Kunal Sharma
```

# Test source

```ts
  128 |     await page.goto('http://rahulshettyacademy.com/client/auth/login');
  129 |     await page.locator("input[type='email']").fill(email);
  130 |     await page.locator("input[type='password']").fill('Dummy@0306');
  131 |     await page.locator("input[type='submit']").click();
  132 |     await page.waitForLoadState('networkidle');
  133 |     await page.locator('.card-body b').first().waitFor();
  134 |     const titles = await page.locator('.card-body b').allTextContents();
  135 |     const count = await products.count();
  136 |     console.log(titles);
  137 |     for(let i=0;i<count;++i)
  138 |         {
  139 |             if(await products.nth(i).locator('b').textContent() === productName)
  140 |             {
  141 |                await products.nth(i).locator(".fa-shopping-cart").click();
  142 |                break;
  143 |             }
  144 |         }
  145 |     await page.locator("button[routerlink *= 'cart']").click();
  146 |     await page.locator(".cart ul li div div[class='cartSection'] h3").first().waitFor();
  147 |     const cartList = page.locator(".cart ul li div div[class='cartSection'] h3");
  148 |     const cartCount = await cartList.count();
  149 |     console.log(cartCount);
  150 |     console.log(await cartList.allTextContents());
  151 |     for(let j=0;j<cartCount;j++)
  152 |     {
  153 |         if(await cartList.nth(j).textContent() === productName)
  154 |         {
  155 |             console.log('Test successful')
  156 |             break;
  157 |         }
  158 |     }
  159 |     await page.locator('.totalRow button').click();
  160 |     await page.locator("input[placeholder='Select Country']").pressSequentially('ind');
  161 |     const options = page.locator("section[class='ta-results list-group ng-star-inserted']");
  162 |     await options.waitFor();
  163 |     const cnt = await options.locator("button").count();
  164 |     for(let k=0;k<cnt;++k)
  165 |     {
  166 |         if(await options.locator('button').nth(k).textContent() === ' India')
  167 |         {
  168 |            await options.locator('button').nth(k).click();
  169 |            break;
  170 |         }
  171 |     }
  172 |     await page.pause();
  173 |     await expect(page.locator('.user__name label')).toHaveText(email);
  174 |     await page.locator(".field input").nth(2).fill("063");
  175 |     await page.locator(".field input").nth(3).fill("Hela");
  176 |     
  177 |     await page.locator(".action__submit").click();
  178 |     await page.locator('.hero-primary').waitFor();
  179 |     await expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
  180 |     const orderId = await page.locator("td label").last().textContent();
  181 |     console.log(orderId);
  182 |     await page.locator("button[routerlink='/dashboard/myorders']").click();
  183 |     await page.locator("tbody").waitFor();
  184 |     const ordersCount = await page.locator("tbody tr").count();
  185 |     const ordersLoc = page.locator("tbody tr");
  186 |     for(let l=0;l<ordersCount;++l)
  187 |     { 
  188 | 
  189 |         const orId = await ordersLoc.nth(l).locator("th").textContent();
  190 |         if(orderId.includes(orId))
  191 |         {
  192 |             console.log('Test successful again')
  193 |             await ordersLoc.nth(l).locator("td button[class='btn btn-primary']").click();
  194 |             break;
  195 |         }
  196 |     }
  197 |     await page.pause();
  198 | });
  199 | 
  200 | 
  201 | test('tc11',async({page})=>
  202 |     {
  203 |        await page.goto('http://rahulshettyacademy.com/angularpractice/');
  204 |        await page.getByLabel("Check me out if you Love IceCreams!").click();
  205 |        await page.getByLabel("Gender").selectOption("Male");
  206 |        await page.getByLabel("Employed").click();
  207 |        await page.getByPlaceholder("Password").fill("aman");
  208 |        await page.getByRole("button",{name:'Submit'}).click();
  209 |        await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
  210 |        await page.getByRole("link",{name:'Shop'}).click();
  211 |        await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole('button').click();
  212 |     });
  213 | 
  214 | 
  215 |     test.only('tc12', async({page})=>{
  216 |     
  217 |     const email = "aman3@gmail.com"
  218 |     const productName = 'ZARA COAT 3';
  219 |     const products = page.locator('.card-body');
  220 |     await page.goto('http://rahulshettyacademy.com/client/auth/login');
  221 |     await page.getByPlaceholder("email@example.com").fill(email);
  222 |     await page.getByPlaceholder("enter your passsword").fill('Dummy@0306');
  223 |     await page.getByRole("button",{name:'login'}).click();
  224 |     await page.waitForLoadState('networkidle');
  225 |     await page.locator('.card-body b').first().waitFor();
  226 | 
  227 |     await page.locator('.card-body b').filter({hasText: productName})
> 228 |     .getByRole("button",{name:'Add To Cart'}).click();
      |                                               ^ Error: locator.click: Test timeout of 30000ms exceeded.
  229 |     await page.getByRole('listitem').getByRole("button",{name:'cart'}).click();
  230 |     await page.locator(".cart ul li div div[class='cartSection'] h3").first().waitFor();
  231 |     const cartList = page.locator(".cart ul li div div[class='cartSection'] h3");
  232 |     await expect(page.getByText(productName)).toBeVisible();
  233 |     await page.getByRole('button',{name:'Checkout'}).click();
  234 |     await page.getByPlaceholder("Select Country").pressSequentially('ind');
  235 |     const options = page.locator("section[class='ta-results list-group ng-star-inserted']");
  236 |     await options.waitFor();
  237 |     const cnt = await options.locator("button").count();
  238 |     for(let k=0;k<cnt;++k)
  239 |     {
  240 |         if(await options.locator('button').nth(k).textContent() === ' India')
  241 |         {
  242 |            await options.locator('button').nth(k).click();
  243 |            break;
  244 |         }
  245 |     }
  246 |     await page.pause();
  247 |     await expect(page.locator('.user__name label')).toHaveText(email);
  248 |     await page.locator(".field input").nth(2).fill("063");
  249 |     await page.locator(".field input").nth(3).fill("Hela");
  250 |     
  251 |     await page.locator(".action__submit").click();
  252 |     await page.locator('.hero-primary').waitFor();
  253 |     await expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
  254 |     const orderId = await page.locator("td label").last().textContent();
  255 |     console.log(orderId);
  256 |     await page.locator("button[routerlink='/dashboard/myorders']").click();
  257 |     await page.locator("tbody").waitFor();
  258 |     const ordersCount = await page.locator("tbody tr").count();
  259 |     const ordersLoc = page.locator("tbody tr");
  260 |     for(let l=0;l<ordersCount;++l)
  261 |     { 
  262 | 
  263 |         const orId = await ordersLoc.nth(l).locator("th").textContent();
  264 |         if(orderId.includes(orId))
  265 |         {
  266 |             console.log('Test successful again')
  267 |             await ordersLoc.nth(l).locator("td button[class='btn btn-primary']").click();
  268 |             break;
  269 |         }
  270 |     }
  271 |     await page.pause();
  272 | });
  273 | 
  274 | 
  275 | test.only('calendar',async({page})=>
  276 | {
  277 |     const month='6';
  278 |     const date='15';
  279 |     const year='27';
  280 |     const expectedList = [month,date,year];
  281 |     await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
  282 |     await page.locator(".react-date-picker__inputGroup").click();
  283 |     await page.locator('.react-calendar__navigation__label').click();
  284 |     await page.locator('.react-calendar__navigation__label').click();
  285 |     await page.getByText(year).click();
  286 |     await page.locator('.react-calendar__year-view__months__month').nth(Number(month)-1).click();
  287 |     await page.locator('//abbr[text()='+date+']').click();
  288 |     const input =page.locator('react-date-picker__inputGroup__input');
  289 |     for(let i=0;i<expectedList.length;i++)
  290 |     {
  291 |         const val = await input.nth(i).inputValue();
  292 |         expect(val).toEqual(expectedList(i));
  293 |     }
  294 | });
```