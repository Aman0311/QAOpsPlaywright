const {test,expect} = require('@playwright/test')

test('Assignment', async({page})=>
    {
        let seats;
        let seatsAfter;
        const url = 'https://eventhub.rahulshettyacademy.com';
        await page.goto(url);
        await page.getByPlaceholder('you@email.com').fill('aman@gmail.com');
        await page.getByLabel('Password').fill('Aman@0311');
        await page.getByRole('button',{name:'Sign In'}).click();
        await page.getByRole('link',{name:'Browse Events →'}).isVisible();
        await page.getByRole('button',{name:'Admin'}).click();
        await page.locator('.animate-fade-in a').first().click();
        const title = `Test Event ${Date.now()}`;
        await page.getByPlaceholder('Event title').fill(title);
        await page.locator('#admin-event-form textarea').fill('Event to host a playwright automation session with Aman.');
        await page.getByLabel('City').fill('New York');
        await page.getByLabel('Venue').fill('Madison Square Garden');
        await page.getByLabel('Event Date & Time').pressSequentially('11070020271000AM');
        await page.getByLabel('Price ($)').fill('100');
        await page.getByLabel('Total Seats').fill('22000');
        await page.locator('#add-event-btn').click();
        await page.getByText('Event created!').isVisible();
        await page.locator('#nav-events').click();
        const cards = page.locator('#event-card');
        await cards.first().waitFor();
        let count = await cards.count();
        for(let i = 0; i<count; i++)
        {
            const event = await cards.nth(i).locator('div a h3').textContent();
            if(event === title)
            {
                 seats = await cards.nth(i).locator('.p-4 .flex div span').textContent();
                 seats = parseInt(seats.replace(/\D/g, ''));
                 await cards.nth(i).getByRole('link',{name:'Book Now'}).click();
            }

        }
        await page.locator('#ticket-count').textContent() === '1';
        await page.getByLabel('Full Name').fill('Aman Singh');
        await page.getByLabel('Email').fill('aman123@gmail.com');
        await page.getByPlaceholder('+91 98765 43210').fill('+91 7004146483');
        await page.getByRole('button',{name:'Confirm Booking'}).click();  
        const bookingRef = await page.locator('.booking-ref').textContent();
        await page.getByRole('button',{name:'View My Bookings'}).click();
        const bookingCard = page.locator('#booking-card');
        await bookingCard.first().waitFor();
        const bookingCount = await bookingCard.count();
        page.url() === url+'/bookings';
        for(let j = 0;j<bookingCount; j++)
        {
            let ref = await bookingCard.nth(j).locator('div div div .booking-ref').textContent();
            if(ref === bookingRef)
            {
                await bookingCard.nth(j).isVisible();
                console.log(await bookingCard.nth(j).locator('div div h3').textContent() === title);
            }
        }
        await page.locator('#nav-events').click();
        await cards.first().waitFor();
        count = await cards.count();
        for(let i = 0; i<count; i++)
        {
            const event = await cards.nth(i).locator('div a h3').textContent();
            if(event === title)
            {
                 seatsAfter = await cards.nth(i).locator('.p-4 .flex div span').textContent();
                 seatsAfter = parseInt(seatsAfter.replace(/\D/g, ''));
            }

        }
        console.log('Seats before: '+seats);
        console.log('Seats After: '+seatsAfter);
        expect(seatsAfter).toBe(seats - 1);
    })