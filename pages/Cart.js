const { expect } = require("@playwright/test");

class Cart {
    constructor(page) {
        this.page = page;
        this.cartBtn = page.locator('[data-test="shopping-cart-link"]');
        this.checkOutBtn = page.getByRole("button", { name: 'Checkout' });
        this.contShoppingBtn = page.getByRole("button", { name: 'Continue Shopping' });
        this.removeLight = page.locator('[data-test="remove-sauce-labs-bike-light"]');
        this.firstName = page.locator('[data-test="firstName"]');
        this.lastName = page.locator('[data-test="lastName"]');
        this.postalCode = page.locator('[data-test="postalCode"]');
        this.ctnButton = page.locator('[data-test="continue"]');
        this.canclButton = page.getByRole("button", { name: 'Cancel' });
    }

    async gotoCart() {
        await this.cartBtn.click();
    }

    async backToDashboard() {
        await this.contShoppingBtn.click();
    }

    async removeItem() {
        await this.removeLight.click();
    }

    async verifyItemInCart(productName) {
        await expect(this.page.locator('.cart_item').filter({ hasText: productName })).toBeVisible();
    }

    async navigateToCheckout() {
        await this.checkOutBtn.click();
    }

    async fillFields(firstName, lastName, postalCode) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
    }

    async continueCheckout() {
        await this.ctnButton.click();
    }

    async chceckOutItem(fName, lName, code) {
        await this.navigateToCheckout();
        await this.fillFields(fName, lName, code);
        await this.continueCheckout();
    }

    async cancelCheckout() {
        await this.canclButton.click();
    }
}

module.exports = { Cart };
