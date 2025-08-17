import { expect } from "@playwright/test";
import CommonAction from "../commonAction.js";

export default class Securepage{
    constructor(page) {
        this.actions = new CommonAction(page);
    }
    async getMessage() {
        return await this.actions.getText('#flash');
    }
    async assertLoggedInMessage(theMessage) {
        const message = await this.getMessage();
        expect(message).toContain(theMessage);
        
    }
 }
