const { expect } = require("@playwright/test");

class OrderSummary {
    constructor(page) {
        this.page = page;
        this.finishBtn = page.locator('[data-test="finish"]');
        this.checkSum = page.locator('[data-test="complete-header"]');
        this.backHome = page.locator('[data-test="back-to-products"]');
    }

    async finishOrder() {
        await this.finishBtn.click();
    }

    async getSummaryText() {
        return this.page.locator('.checkout_summary_container').innerText();
    }
}

module.exports = { OrderSummary };
