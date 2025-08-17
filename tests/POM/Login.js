import { expect } from "@playwright/test";
import CommonAction from "../commonAction.js"


export default class LoginPage {
    constructor(page) {
        this.actions = new CommonAction(page);
    }

    async navigateToLoginPage() {
        await this.actions.navigateto('https://the-internet.herokuapp.com/login');
    }
    async enterUsername(username) {
        await this.actions.fillInput('#username', username);
        await this.actions.fillInput('#password', 'SuperSecretPassword!');
        await this.actions.clickElement('button[type="submit"]');
    }
}