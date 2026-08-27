const {test, expect, request} = require('@playwright/test')

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';
const API_URL = BASE_URL + '/api'
const loginPayload = {email: 'amanVishal@yahoo.com', password: 'Aman@0311'};
let ide;

test.beforeAll('Login via yahoo', async() =>
{
    //Login
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post('https://api.eventhub.rahulshettyacademy.com/api/auth/login', 
        {
            data: loginPayload,
        }
    )
    expect(loginResponse.ok()).toBeTruthy();
    const loginResJson = await loginResponse.json();
    const token = loginResJson.token;
    console.log(token);

    //Events
    const eventsResponse = await apiContext.get('https://api.eventhub.rahulshettyacademy.com/api/events',
        {
            headers: 
            {
                Authorization: 'Bearer '+token,
            }
        }
    )
    expect(eventsResponse.ok()).toBeTruthy();
    const eventsResJson = await eventsResponse.json();
    console.log(eventsResJson.data[1].id);


    //Book an event
    const bookingPayload = {customerEmail: "amanVishal@yahoo.com",
            customerName: "Kumar Aman",
            customerPhone: "+918597431029",
            eventId: eventsResJson.data[1].id,
            quantity: 1};

    const bookingResponse = await apiContext.post('https://api.eventhub.rahulshettyacademy.com/api/bookings',
        {
            data: bookingPayload,
            headers: 
            {
                Authorization: 'Bearer '+token,
            }
        }
    )
    const bookingResJson = await bookingResponse.json();
    ide = bookingResJson.data.id;
    console.log(ide);

})

test('Check gmail user', async({page}) =>
{
    await page.goto('https://eventhub.rahulshettyacademy.com');
    await page.locator('#email').fill('aman@gmail.com');
    await page.locator('#password').fill('Aman@0311');
    await page.locator('#login-btn').click();
    await page.waitForLoadState('networkidle');
    await page.goto('https://eventhub.rahulshettyacademy.com/bookings/${ide}');
    await page.waitForLoadState('networkidle');
    const message = await page.locator('h3.text-lg');
    await expect(message).toHaveText('Booking not found');
})
