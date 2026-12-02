const { Login } = require("./Login");
const { Dashboard } = require("./Dashboard");
const { Cart } = require("./Cart");
const { OrderSummary } = require("./OrderSummary");
const { Logout } = require("./Logout");

class POManager {
    constructor(page) {
        this.page = page;
        this.login = new Login(page);
        this.dashboard = new Dashboard(page);
        this.cart = new Cart(page);
        this.orderSummary = new OrderSummary(page);
        this.logout = new Logout(page);
    }

    getLoginPage() {
        return this.login;
    }

    getDashboardPage() {
        return this.dashboard;
    }

    getCartPage() {
        return this.cart;
    }

    getOrderSummaryPage() {
        return this.orderSummary;
    }

    logoutFromPage() {
        return this.logout;
    }
}

module.exports = { POManager };
