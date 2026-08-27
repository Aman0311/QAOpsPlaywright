class OrderHistory {
    constructor(page) {
        this.page = page;
        this.tableRows = page.locator("table tbody tr");
    }

    async validateOrder(product,req) {
        await this.tableRows.first().waitFor();
        const tableCount = await this.tableRows.count();
        for (let n = 0; n < tableCount; n++) {
            const getId = await this.tableRows.nth(n).locator('th').textContent();
            console.log(getId);
            if (getId.includes(req)) {
                console.log('control is here');
                await this.tableRows.nth(n).locator('td button').first().click();
                break;
            }
        }
        await this.page.pause();
        const prod = await this.page.locator("div .title").textContent();
        console.log(prod.includes(product));
    }
}

module.exports = {OrderHistory}
