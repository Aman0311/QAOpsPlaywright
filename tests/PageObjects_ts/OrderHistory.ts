import { expect, type Locator, type Page } from '@playwright/test'

export class OrderHistory {
    page: Page;
    tableRows: Locator;

    constructor(page: Page) {
        this.page = page;
        this.tableRows = page.locator("table tbody tr");
    }

    async validateOrder(product: string, req: string) {
        await this.tableRows.first().waitFor();
        const tableCount = await this.tableRows.count();
        for (let n = 0; n < tableCount; n++) {
            let getId: any
            getId = await this.tableRows.nth(n).locator('th').textContent();
            console.log(getId);
            if (getId.includes(req)) {
                console.log('control is here');
                await this.tableRows.nth(n).locator('td button').first().click();
                break;
            }
        }
        await this.page.pause();
        let prod: any
        prod = await this.page.locator("div .title").textContent();
        console.log(prod.includes(product));
    }
}

module.exports = { OrderHistory }
