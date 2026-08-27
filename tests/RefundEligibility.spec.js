const {test,expect} = require('@playwright/test')

const baseUrl = 'https://eventhub.rahulshettyacademy.com'; 
test('refund eligibility', async({page})=>{
    await page.goto(baseUrl);
    await page.getByPlaceholder('you@email.com').fill('aman@gmail.com');
    await page.getByLabel('Password').fill('Aman@0311');
    await page.getByRole('button',{name:'Sign In'}).click();
    await page.locator('#nav-events').click();
    const eventCards = page.locator('#event-card');
    await eventCards.first().waitFor();
    await eventCards.nth(1).locator('.p-4 .flex a').click();
    await page.getByLabel('Full Name').fill('Aman Singh');
    await page.getByLabel('Email').fill('aman@gmail.com');
    await page.getByLabel('Phone').fill('+912345678901');
    await page.getByRole('button',{name:'Confirm Booking'}).click();
    await page.getByRole('button',{name:'View My Bookings'}).click();
    const bookingCards = page.locator('#booking-card');
    await bookingCards.first().waitFor();
    const curUrl = page.url();
    expect(curUrl).toBe(baseUrl+'/bookings');
    await bookingCards.first().locator('.flex a').click();
    await page.getByRole('button',{name:'← Back to My Bookings'}).waitFor();
    await page.getByText('Booking Information').isVisible();
    const ref = await page.locator('.items-start div div .font-bold').textContent();
    console.log(ref);
    const title = await page.locator('.items-start  div h1').textContent();
    console.log(title);
    expect(ref.charAt(0)).toBe(title.charAt(0));
    await page.getByRole('button',{name:'Check eligibility for refund?'}).click();
    page.locator('#refund-spinner').isVisible();
    await expect(page.locator('#refund-spinner')).not.toBeVisible({timeout:6000});
    await page.locator('#refund-result').isVisible();
    const eligibleText = await page.locator('#refund-result').textContent();
    expect(eligibleText).toContain('Eligible for refund');
    expect(eligibleText).toContain('Single-ticket bookings qualify for a full refund');

});