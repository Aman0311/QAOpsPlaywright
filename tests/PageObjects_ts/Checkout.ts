import { expect, type Page, type Locator } from '@playwright/test';

export class Checkout {
    page: Page;
    datePicker: Locator;
    cvv: Locator;
    nameOnCard: Locator;
    selectCountry: Locator;
    list: Locator;
    placeOrderBtn: Locator;
    placed: Locator;
    orderHistory: Locator;
    constructor(page: Page) {
        this.page = page;
        this.datePicker = page.locator(".small .ddl");
        this.cvv = page.locator(".small input").first();
        this.nameOnCard = page.locator(".row .field .txt").nth(2);
        this.selectCountry = page.locator("input[placeholder='Select Country']");
        this.list = page.locator("section .list-group-item");
        this.placeOrderBtn = page.locator(".actions .btnn");
        this.placed = page.locator("label[class='ng-star-inserted']");
        this.orderHistory = page.locator("label[routerlink ='/dashboard/myorders']");
    }

    async placeOrder(acOrId: String, l: number) {
        await this.datePicker.first().selectOption("06");
        await this.datePicker.last().selectOption("30");
        await this.cvv.fill("045");
        await this.nameOnCard.fill("Aman");
        await this.selectCountry.pressSequentially("Ind");
        await this.list.first().waitFor();
        const listCount = await this.list.count();
        for (let k = 0; k < listCount; k++) {
            if (await this.list.nth(k).locator('span').textContent() === " India") {
                await this.list.nth(k).locator('span').click();
                break;
            }
        }
        await this.placeOrderBtn.click();
        await this.placed.first().waitFor();
        const placedCount = await this.placed.count();
        console.log(placedCount)

        for (let m = 0; m < placedCount; m++) {
            let text: any;
            text = await this.placed.nth(m).textContent();
            if (text.includes(acOrId)) {
                l = m;
                break;
            }
        }
        let orId: any
        orId = (await this.placed.nth(l).textContent() ?? "").split("|");
        const req = orId[1].trim();
        await this.orderHistory.click();
        return req;
    }
}

module.exports = { Checkout }