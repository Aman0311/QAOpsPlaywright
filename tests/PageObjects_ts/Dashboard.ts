import { expect, type Locator, type Page } from '@playwright/test'

export class Dashboard {
    page: Page;
    cards: Locator;
    cart: Locator;
    constructor(page: Page) {
        this.page = page;
        this.cards = page.locator(".card .card-body");
        this.cart = page.locator("button[routerlink='/dashboard/cart']");
    }

    async addDesiredProduct(product: String) {
        await this.cards.first().waitFor();
        const count = await this.cards.count();
        console.log(count);
        for (let i = 0; i < count; ++i) {
            console.log(await this.cards.nth(i).locator("h5 b").textContent());
            if (await this.cards.nth(i).locator("h5 b").textContent() === product) {
                console.log('came to add');
                await this.cards.nth(i).locator("text= Add To Cart").last().click();
                break;
            }
        }

    }

    async goToCart() {
        await this.cart.click()
    }
}

module.exports = { Dashboard }