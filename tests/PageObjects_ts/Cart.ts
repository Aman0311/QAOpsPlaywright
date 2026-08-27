import { expect, type Locator, type Page } from '@playwright/test';

export class Cart {
    page: Page;
    cartItems: Locator;
    checkout: Locator;
    constructor(page: Page) {
        this.page = page;
        this.cartItems = page.locator(".cartWrap .items");
        this.checkout = page.locator("li button[type='button']");
    }

    async getOrderId(product: String, orderId: any) {
        const cartCount = await this.cartItems.count();
        console.log(cartCount);
        for (let j = 0; j < cartCount; j++) {

            if (await this.cartItems.nth(j).locator("div div h3").textContent() === product) {
                orderId = await this.cartItems.nth(j).locator("div div .itemNumber").textContent();
                break;
            }
        }
        const arrOrd = orderId.split('#');
        const acOrId = arrOrd[1];
        console.log(acOrId);
        await this.checkout.click();
        return acOrId;
    }
}

module.exports = { Cart }